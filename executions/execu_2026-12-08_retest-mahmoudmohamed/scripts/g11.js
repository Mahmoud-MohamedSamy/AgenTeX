// Live Help Center page as a guest: Get help → guided → Ask our assistant / Talk to a person
const path=require('path');const {chromium}=require(path.join('D:/Software Testing/Automation/Agentex Installation/Agentex Installation','node_modules/playwright-core'));const SS=path.resolve(__dirname,'../screenshots/raw')+'/';
const HOME='https://crm.taviportal.com/help/hc1.a7a7a7a7000000000000000000000007.UDdEbcaxeP9gW-690O9IoV657kQGiQz7x0Dg-o3hXiI/';
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});const p=await b.newPage({viewport:{width:1440,height:900}});const o={};const resp=[];
p.on('response',r=>{if(/guided|assistant|omnichannel|salesiq|chat/i.test(r.url()))resp.push(r.status()+' '+r.request().method()+' '+r.url().replace(/\?.*/,'').replace(/hc1\.[\w.-]+/,'HK').slice(0,120))});
await p.goto(HOME,{waitUntil:'domcontentloaded'});await p.waitForTimeout(5000);o.home=(await p.locator('body').innerText()).replace(/\s+/g,' ').slice(0,500);
o.links=(await p.locator('a:visible,button:visible').allInnerTexts()).map(x=>x.trim()).filter(x=>/help|guided|assistant|ticket|chat/i.test(x)).slice(0,10);
const gh=p.getByText(/get help/i).first();if(await gh.count()){await gh.click();await p.waitForTimeout(4000);o.getHelp=(await p.locator('body').innerText()).replace(/\s+/g,' ').slice(0,600);o.url=p.url().replace(/hc1\.[\w.-]+/,'HK')}
await p.screenshot({path:SS+'g11-live-hc.png'});o.resp=resp.slice(-10);await b.close();console.log(JSON.stringify(o,null,1))})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
