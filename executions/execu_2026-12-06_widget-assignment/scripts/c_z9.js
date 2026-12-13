const o={};for(const u of ['https://desk.zoho.com/agent/qaanywarehw','https://desk.zoho.com/agent/']){await page.goto(u,{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(15000);o[u.slice(-12)]={url:page.url().replace(/[?#].*/,''),t:mask((await page.innerText('body').catch(()=>'')).slice(0,500))};await shot('z9-user1-'+(u.includes('qaany')?'portal':'agent'))}
return o;
