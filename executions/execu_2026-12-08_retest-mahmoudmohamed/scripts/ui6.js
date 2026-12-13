const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const {chromium}=require(path.join(P,'node_modules/playwright-core'));
const RUN=path.resolve(__dirname,'..');const SS=RUN+'/screenshots/raw/';const HOME='https://staging-crm.taviportal.com/help/hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw/';
const out={};
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});
for(const [scheme,w,h] of [['light',1280,900],['dark',1280,900],['light',360,780]]){const tag=scheme+w;const ctx=await b.newContext({viewport:{width:w,height:h},colorScheme:scheme});const p=await ctx.newPage();
 await p.goto(HOME,{waitUntil:'networkidle',timeout:90000});await p.waitForTimeout(1500);await p.mouse.click(w-50,h-50);await p.waitForTimeout(4000);
 const f=p.frames().find(x=>x.url().includes('/embed/help/app'));if(!f){out[tag]='widget did not open';await ctx.close();continue}
 out[tag+' home']=(await f.locator('body').innerText()).replace(/\s+/g,' ').slice(0,250);
 await f.getByRole('button',{name:/^Tickets/}).or(f.getByRole('tab',{name:/Tickets/})).or(f.getByText(/^Tickets$/)).first().click().catch(e=>out[tag+' tabErr']=e.message.slice(0,80));await p.waitForTimeout(2500);out[tag+' tickets']=(await f.locator('body').innerText()).replace(/s+/g,' ').slice(0,250);const nt=f.getByText(/new ticket|submit a ticket|create a ticket/i).first();if(await nt.count()){await nt.click();await p.waitForTimeout(3000)}
 const dd=f.getByText('Choose a department');if(await dd.count()){await dd.first().click();await p.waitForTimeout(600);await f.getByRole('option',{name:'Tech'}).click().catch(()=>{});await p.waitForTimeout(2000)}
 const s=f.locator('input[name=subject]');out[tag+' subject']=await s.count();
 if(await s.count()){await f.locator('input[type=email]').first().fill('qa.rt.3189@example.com').catch(()=>{});await s.pressSequentially('forgot password',{delay:60});await p.waitForTimeout(3500);
  out[tag+' rows']=await f.$$eval('[class*=suggestions__row]',e=>e.map(x=>x.innerText.split('\n')[0]));
  await p.screenshot({path:SS+`3189-widget-${tag}.png`});
  const before=await f.$$eval('input:not([type=hidden]),textarea',e=>e.map(x=>x.value));
  const r=f.locator('[class*=suggestions__row]').first();if(await r.count()){await r.click();await p.waitForTimeout(4000);
   out[tag+' panel']=await f.evaluate(()=>{const x=document.querySelector('[class*=suggested]');return x?x.className+' | role='+x.getAttribute('role')+' | '+x.innerText.slice(0,60).replace(/\s+/g,' '):'none'});
   await p.screenshot({path:SS+`3189-widget-${tag}-open.png`});
   const c=f.locator('[class*=suggested] button').first();await c.click().catch(()=>{});await p.waitForTimeout(1200);
   const after=await f.$$eval('input:not([type=hidden]),textarea',e=>e.map(x=>x.value));out[tag+' kept']=JSON.stringify(before)===JSON.stringify(after);}
  out[tag+' hscroll']=await f.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth);}
 await ctx.close()}
console.log(JSON.stringify(out,null,1));await b.close()})().catch(e=>{console.error(e.message);console.log(JSON.stringify(out,null,1));process.exit(1)});
