const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const {chromium}=require(path.join(P,'node_modules/playwright-core'));
const RUN=path.resolve(__dirname,'..');const SS=RUN+'/screenshots/raw/';const HOME='https://staging-crm.taviportal.com/help/hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw/';
const out={};
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});
// Arabic HC form
let p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();
await p.goto(HOME+'tickets/new',{waitUntil:'networkidle',timeout:90000});await p.getByText('العربية').first().click();await p.waitForTimeout(2500);
out.dir=await p.evaluate(()=>document.documentElement.dir||document.body.dir);
await p.locator('button,[role=combobox]').filter({hasText:/قسم|department/i}).first().click().catch(()=>{});await p.waitForTimeout(800);
const opt=p.getByRole('option').last();if(await opt.count())await opt.click();await p.waitForTimeout(2000);
const subj=p.locator('input[name=subject]');await subj.pressSequentially('تغيير رقم الجواله',{delay:60});await p.waitForTimeout(3000);
out.arRows=await p.$$eval('[class*=suggestions__row]',e=>e.map(x=>x.innerText.split('\n')[0]));out.arHeading=await p.locator('[class*=suggestions__heading]').first().innerText().catch(()=>'none');
await p.screenshot({path:SS+'3189-ar-suggestions.png'});await p.context().close();
// Widget ticket form (Test Help Widget on HC page), light + dark
for(const scheme of ['light','dark']){const ctx=await b.newContext({viewport:{width:1280,height:900},colorScheme:scheme});p=await ctx.newPage();
 await p.goto(HOME,{waitUntil:'networkidle',timeout:90000});
 await p.locator('button[aria-label*=help i], [class*=launcher] button, button:has(svg)').last().click().catch(()=>{});await p.waitForTimeout(4000);
 const frames=p.frames().map(f=>f.url().slice(0,90));out['frames '+scheme]=frames;
 const f=p.frames().find(f=>/widget|help-widget|hw/i.test(f.url())&&f!==p.mainFrame());
 if(f){out['widget text '+scheme]=(await f.locator('body').innerText()).slice(0,400);
  const t=f.getByText(/submit a ticket|new ticket|contact/i).first();if(await t.count()){await t.click();await p.waitForTimeout(3000)}
  const fd=f.getByText('Choose a department');if(await fd.count()){await fd.first().click();await f.getByRole('option',{name:'Tech'}).click().catch(()=>{});await p.waitForTimeout(2000)}
  const s=f.locator('input[name=subject]');out['widget subject field '+scheme]=await s.count();
  if(await s.count()){await s.pressSequentially('forgot password',{delay:60});await p.waitForTimeout(3000);
   out['widget rows '+scheme]=await f.$$eval('[class*=suggestions__row]',e=>e.map(x=>x.innerText.split('\n')[0]));
   await p.screenshot({path:SS+`3189-widget-${scheme}.png`});
   const r=f.locator('[class*=suggestions__row]').first();if(await r.count()){await r.click();await p.waitForTimeout(4000);out['widget panel '+scheme]=await f.$eval('.hc-suggested, [class*=suggested]',x=>x.className+' | '+x.innerText.slice(0,80)).catch(()=>'none');
    await p.screenshot({path:SS+`3189-widget-${scheme}-open.png`});}}
 } await ctx.close()}
console.log(JSON.stringify(out,null,1));await b.close()})().catch(e=>{console.error(e.message);console.log(JSON.stringify(out,null,1));process.exit(1)});
