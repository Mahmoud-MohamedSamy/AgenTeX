const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const {chromium}=require(path.join(P,'node_modules/playwright-core'));
const RUN=path.resolve(__dirname,'..');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();
await p.goto('https://staging-crm.taviportal.com/help/hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw/tickets/new',{waitUntil:'networkidle',timeout:90000});await p.waitForTimeout(3000);
console.log(p.url());console.log((await p.innerText('main').catch(()=>p.innerText('body'))).slice(0,1200));
console.log(JSON.stringify(await p.$$eval('input,textarea,select',e=>e.map(x=>[x.tagName,x.name,x.id,x.type,x.getAttribute('aria-label')]))));
await p.screenshot({path:RUN+'/screenshots/raw/3189-form-raw.png'});await b.close()})();
