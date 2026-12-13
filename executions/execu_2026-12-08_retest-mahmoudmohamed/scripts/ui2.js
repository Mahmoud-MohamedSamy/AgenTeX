const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const {chromium}=require(path.join(P,'node_modules/playwright-core'));
const RUN=path.resolve(__dirname,'..');const SS=RUN+'/screenshots/raw/';
const HOME='https://staging-crm.taviportal.com/help/hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw/';
const out={};
async function run(width,tag){const b=await chromium.launch({channel:'msedge',headless:true});const ctx=await b.newContext({viewport:{width,height:900}});const p=await ctx.newPage();
 const sugg=[];p.on('response',r=>{if(r.url().includes('/kb/suggestions'))sugg.push(r.status())});
 const searches=[];p.on('request',r=>{if(/kb\/search/.test(r.url()))searches.push(r.url().slice(-40))});
 await p.goto(HOME+'tickets/new',{waitUntil:'networkidle',timeout:90000});await p.getByText('Choose a department').first().click();await p.getByRole('option',{name:'Tech'}).click();await p.waitForTimeout(2500);
 const fields=await p.$$eval('input,textarea,select',e=>e.map(x=>[x.tagName,x.name||x.id,x.type,(x.labels&&x.labels[0]?.innerText||'').slice(0,30)]));out[tag+' fields']=JSON.stringify(fields).slice(0,600);
 const subj=p.getByLabel(/subject/i).first();await subj.fill('');await subj.pressSequentially('I forgot my password',{delay:60});
 await p.waitForTimeout(2500);
 const rows=await p.$$eval('.suggestions__row, [class*=suggestions__row]',e=>e.map(x=>x.innerText.split('\n')[0]));out[tag+' rows after subject']=JSON.stringify(rows);
 out[tag+' heading']=await p.locator('[class*=suggestions__heading]').first().innerText().catch(()=>'none');
 await p.screenshot({path:SS+`3189-${tag}-suggestions.png`,fullPage:false});
 const desc=p.locator('textarea').first();if(await desc.count()){await desc.fill('I also cannot connect over the VPN from home');await p.waitForTimeout(2500)}
 out[tag+' rows after description']=JSON.stringify(await p.$$eval('[class*=suggestions__row]',e=>e.map(x=>x.innerText.split('\n')[0])));
 const em=p.locator('input[type=email]').first();if(await em.count())await em.fill('qa.rt.3189@example.com');
 const nm=p.locator('input[name*=name i]').first();if(await nm.count())await nm.fill('QA RT Guest');
 const before=await p.$$eval('input:not([type=hidden]),textarea',e=>e.map(x=>x.value));
 await p.locator('[class*=suggestions__row]').first().click();await p.waitForTimeout(2000);
 const panel=await p.$eval('.hc-suggested',x=>({cls:x.className,role:x.getAttribute('role'),text:x.innerText.slice(0,120)})).catch(()=>null);out[tag+' panel']=JSON.stringify(panel);
 await p.screenshot({path:SS+`3189-${tag}-article-open.png`});
 const close=p.locator('.hc-suggested button[aria-label*=Close i], .hc-suggested button:has-text("Close")').first();if(await close.count())await close.click();else await p.keyboard.press('Escape');await p.waitForTimeout(1000);
 const after=await p.$$eval('input:not([type=hidden]),textarea',e=>e.map(x=>x.value));out[tag+' values kept']=JSON.stringify(before)===JSON.stringify(after)?'yes':'NO '+JSON.stringify([before,after]).slice(0,300);
 out[tag+' panel closed']=!(await p.locator('.hc-suggested').count());
 out[tag+' sideways scroll']=await p.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth);
 out[tag+' suggestion calls']=JSON.stringify(sugg);out[tag+' search calls']=searches.length;
 await b.close()}
(async()=>{await run(1280,'1280');await run(360,'360');console.log(JSON.stringify(out,null,1))})().catch(e=>{console.error(e.message);process.exit(1)});
