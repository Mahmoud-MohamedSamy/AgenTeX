// Live Help Center page as a guest: Get help → guided → Ask our assistant / Talk to a person
const path=require('path');const {chromium}=require(path.join('D:/Software Testing/Automation/Agentex Installation/Agentex Installation','node_modules/playwright-core'));const SS=path.resolve(__dirname,'../screenshots/raw')+'/';
const HOME=process.env.HOME_URL;
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});const p=await b.newPage({userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0',viewport:{width:1440,height:900}});const o={};const resp=[];
p.on('response',r=>{if(/guided|assistant|omnichannel|salesiq|chat/i.test(r.url()))resp.push(r.status()+' '+r.request().method()+' '+r.url().replace(/\?.*/,'').replace(/hc1\.[\w.-]+/,'HK').slice(0,120))});
await p.goto(HOME,{waitUntil:'domcontentloaded'});await p.waitForTimeout(5000);o.home=(await p.locator('body').innerText()).replace(/\s+/g,' ').slice(0,500);
o.links=(await p.locator('a:visible,button:visible').allInnerTexts()).map(x=>x.trim()).filter(x=>/help|guided|assistant|ticket|chat/i.test(x)).slice(0,10);
const gh=p.getByText(/get help/i).first();if(await gh.count()){await gh.click();await p.waitForTimeout(4000);o.getHelp=(await p.locator('body').innerText()).replace(/\s+/g,' ').slice(0,600);o.url=p.url().replace(/hc1\.[\w.-]+/,'HK')}
await p.screenshot({path:SS+''+(process.env.TAG||'g11')+'.png'});o.resp=resp.slice(-10);await b.close();console.log(JSON.stringify(o,null,1))})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
