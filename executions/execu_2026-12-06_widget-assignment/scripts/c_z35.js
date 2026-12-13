const o={};await page.goto('https://salesiq.zoho.com/qaanywarehw/settings/chatrouting',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});for(let i=0;i<20;i++){await sleep(4000);const t=await page.innerText('body').catch(()=>'');if(/Routing rules/.test(t))break}
await page.getByText('Add',{exact:true}).first().click();await sleep(6000);
for(const opt of ['All available operators','Specific operators']){await page.getByText(opt,{exact:true}).first().click();await sleep(2500);await page.mouse.move(700,500);await page.mouse.wheel(0,1500);await sleep(2000);
 const t=await page.innerText('body');o[opt]=mask(t.slice(t.indexOf('Routing criteria'),t.indexOf('Routing criteria')+900));await page.screenshot({path:RUN+'/evidence/Z/z35-'+opt.split(' ')[0]+'.png',timeout:60000}).catch(()=>{})}
// generic settings: routing preferences page
await page.goto('https://salesiq.zoho.com/qaanywarehw/settings/brands/1246857000000002120/',{waitUntil:'domcontentloaded'}).catch(()=>{});await sleep(12000);
const links=await page.evaluate(()=>[...document.querySelectorAll('a,div,span')].map(e=>(e.innerText||'').trim()).filter(t=>/rout|assign|operator/i.test(t)&&t.length<60));o.brandLinks=[...new Set(links)].slice(0,15);
return o;
