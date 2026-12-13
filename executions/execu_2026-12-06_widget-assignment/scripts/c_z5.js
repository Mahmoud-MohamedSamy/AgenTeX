// guest (fresh context, no cookies) view of the Help Center new ticket page
const g=await ctx.browser().newContext({viewport:{width:1440,height:900}});const p=await g.newPage();const o={};
for(const u of ['https://desk.zoho.com/portal/qaanywarehw/en/home','https://desk.zoho.com/portal/qaanywarehw/en/newticket']){await p.goto(u,{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(10000);o[u.slice(-8)]={url:p.url().replace(/[?#].*/,''),t:(await p.innerText('body').catch(()=>'')).slice(0,700)};await p.screenshot({path:RUN+'/evidence/Z/z5-guest-'+u.split('/').pop()+'.png'})}
await g.close();return o;
