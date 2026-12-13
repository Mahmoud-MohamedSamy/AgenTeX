const o={};await page.goto('https://salesiq.zoho.com/qaanywarehw/settings/chatrouting',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});for(let i=0;i<20;i++){await sleep(4000);const t=await page.innerText('body').catch(()=>'');if(/Routing rules/.test(t))break}
o.page=mask((await page.innerText('body')).slice(0,1500));await page.screenshot({path:RUN+'/evidence/Z/z34-siq-routing.png',timeout:60000}).catch(()=>{});
await page.getByText('Add',{exact:true}).first().click({timeout:15000}).catch(e=>o.e=e.message.slice(0,80));await sleep(6000);
o.form=mask((await page.innerText('body')).slice(0,2500));await page.screenshot({path:RUN+'/evidence/Z/z34-siq-routing-add.png',timeout:60000}).catch(()=>{});
// open any dropdown that mentions routing method
const opts=[];for(const lab of ['Route','Assign','Routing']){const x=page.getByText(new RegExp('^'+lab,'i'));const n=await x.count();for(let i=0;i<Math.min(n,4);i++){const t=await x.nth(i).innerText().catch(()=>'');opts.push(t.slice(0,60))}}o.labels=opts;
return o;
