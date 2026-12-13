const o={};await page.goto('https://salesiq.zoho.com/',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(18000);o.url1=page.url();await shot('z33-siq-home');
const base=page.url().replace(/(https:\/\/salesiq\.zoho\.com\/[^/]+).*/,'$1');o.base=base;
for(const p of ['/settings/routing','/settings/chatrouting','/settings/brands']){await page.goto(base+p,{waitUntil:'domcontentloaded'}).catch(()=>{});await sleep(12000);o[p]={url:page.url().slice(0,100),t:mask((await page.innerText('body').catch(()=>'')).slice(0,900))};await shot('z33'+p.replace(/\//g,'-'))}
return o;
