const pw=require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright');const fs=require('fs'),path=require('path');const RUN=path.resolve(__dirname,'..');const E=RUN+'/evidence/r4/browsers';fs.mkdirSync(E,{recursive:true});
const C=JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame/wt-hc-acct.json','utf8'));const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const targets=[['edge',pw.chromium,{channel:'msedge'},{viewport:{width:1440,height:900}}],['firefox',pw.firefox,{},{viewport:{width:1440,height:900}}],['webkit',pw.webkit,{},{viewport:{width:1440,height:900}}],['android-pixel7',pw.chromium,{},pw.devices['Pixel 7']],['iphone13',pw.webkit,{},pw.devices['iPhone 13']]];
const only=process.argv[2];const out={};
for(const [name,bt,lo,co] of targets){if(only&&name!==only)continue;const r={};out[name]=r;let b;
 try{b=await bt.launch(lo);const ctx=await b.newContext(co);const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message.slice(0,120)));
  const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));const T=async()=>(await fr().evaluate(()=>document.body.innerText)).replace(/\s+/g,' ');
  await page.goto('http://localhost:8787/',{waitUntil:'domcontentloaded'});for(let i=0;i<30;i++){await sleep(1000);if(await page.evaluate(()=>document.getElementById('status')?.textContent==='loaded'))break}
  r.loaded=await page.evaluate(()=>document.getElementById('status')?.textContent);const vp=page.viewportSize();await page.screenshot({path:`${E}/${name}-1-launcher.png`});
  await page.mouse.click(vp.width-40,vp.height-40);for(let i=0;i<15;i++){await sleep(1000);if(fr())break}r.launcherClickOpens=!!fr();if(!fr()){await page.evaluate(()=>window.AnywareHelp.open());await sleep(5000)}
  await sleep(4000);r.home=(await T()).slice(0,90);await page.screenshot({path:`${E}/${name}-2-home.png`});
  await fr().getByText('Articles',{exact:true}).last().click();await sleep(3000);const sb=fr().getByRole('searchbox').or(fr().locator('input[type=search]')).first();await sb.fill('password');await sb.press('Enter');await sleep(5000);
  r.search=(await T()).match(/(\d+ results?|No results[^|]{0,40}|reset your portal password)/i)?.[0]||'?';await page.screenshot({path:`${E}/${name}-3-search.png`});
  const art=fr().getByText(/reset your portal password/i).first();if(await art.count()){await art.click();await sleep(4000);r.article=(await T()).slice(0,80)}
  await fr().getByText('Tickets',{exact:true}).last().click();await sleep(4000);
  const [pop]=await Promise.all([ctx.waitForEvent('page',{timeout:30000}),fr().getByRole('button',{name:'Sign in',exact:true}).first().click()]);await pop.waitForLoadState('domcontentloaded');for(let i=0;i<20;i++){await sleep(1000);if(await pop.locator('input[type=password]').count())break}
  r.popupOpened=true;await pop.screenshot({path:`${E}/${name}-4-popup.png`});
  await pop.locator('input[type=email],input[name=email]').first().fill(C.email);await pop.locator('input[type=password]').first().fill(C.password);await pop.getByRole('button',{name:/^sign in$/i}).first().click();
  for(let i=0;i<25;i++){await sleep(1500);if(pop.isClosed())break}r.popupClosedAfterSignIn=pop.isClosed();if(!pop.isClosed()){r.popupLeft=(await pop.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,160);await pop.screenshot({path:`${E}/${name}-4b-popup-left.png`});await pop.close()}
  await page.bringToFront();await sleep(5000);const t=await T();r.signedIn=/To Tech|Subject|tickets/i.test(t)&&!/Sign in to submit/.test(t);r.after=t.slice(0,110);await page.screenshot({path:`${E}/${name}-5-signed-in.png`});
  await page.evaluate(()=>window.AnywareHelp.logout()).catch(()=>{});r.pageErrors=errs;}catch(e){r.error=e.message.slice(0,200)}finally{if(b)await b.close()}}
console.log(JSON.stringify(out,null,1));
