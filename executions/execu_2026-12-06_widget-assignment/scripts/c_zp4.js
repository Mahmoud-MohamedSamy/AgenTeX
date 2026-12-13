// Read-only: what does test user 1 see on desk.zoho.com now? node c_zp4.js <state> <shot>
const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const {chromium}=require(path.join(P,'node_modules/playwright-core'));
(async()=>{const b=await chromium.launch({headless:false,channel:'msedge'});const ctx=await b.newContext({storageState:process.argv[2],viewport:{width:1600,height:900}});const page=await ctx.newPage();
for(const u of ['https://desk.zoho.com/agent/']){await page.goto(u,{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForTimeout(14000);
const t=(await page.innerText('body').catch(()=>'')).replace(/[\w.+-]+@[\w.-]+/g,'<e>');const btns=await page.evaluate(()=>[...document.querySelectorAll('button,a,[role=button]')].filter(e=>e.offsetParent).map(e=>e.innerText.trim()).filter(x=>x&&x.length<40).slice(0,25));
console.log('==',u,'->',page.url().replace(/[?#].*/,''),'\n',t.slice(t.indexOf('already invited'),t.indexOf('already invited')+700),'\nBUTTONS',JSON.stringify(btns).replace(/[\w.+-]+@[\w.-]+/g,'<e>'))}
await page.screenshot({path:process.argv[3]});await b.close()})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
