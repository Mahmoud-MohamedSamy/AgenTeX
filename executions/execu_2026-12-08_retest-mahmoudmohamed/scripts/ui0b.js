const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const {chromium}=require(path.join(P,'node_modules/playwright-core'));
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();
await p.goto('https://staging-crm.taviportal.com/help/hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw/tickets/new',{waitUntil:'networkidle',timeout:90000});
await p.getByText('Choose a department').first().click();await p.waitForTimeout(1000);
console.log(JSON.stringify(await p.$$eval('[role=option],li',e=>e.map(x=>x.innerText.trim()).filter(Boolean).slice(0,20))));
const o=p.locator('[role=option]').first();console.log(await o.count());await b.close()})();
