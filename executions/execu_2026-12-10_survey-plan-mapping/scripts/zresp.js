// node zresp.js <pick 0..4> <maxPages> <tag> : answer the public survey anonymously; picks the Nth option on each question; stops after maxPages.
const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const R=P+'/executions/execu_2026-12-10_survey-plan-mapping';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));const [pick,maxP,tag]=[+process.argv[2],+process.argv[3],process.argv[4]];
(async()=>{const b=await chromium.launch({headless:true,channel:'msedge',args:['--disable-http2']});const ctx=await b.newContext({viewport:{width:1280,height:900}});const p=await ctx.newPage();
 await p.goto('https://survey.zohopublic.com/zs/8TCOWv',{waitUntil:'domcontentloaded',timeout:90000});await p.waitForTimeout(6000);
 for(let pg=1;pg<=maxP;pg++){
  // radio-like groups: click the pick-th visible label inside each question
  await p.evaluate(({pick,tag})=>{const qs=[...document.querySelectorAll('[class*="question"],[id^="q_"],.zs-question')];
   document.querySelectorAll('textarea, input[type=text]').forEach(t=>{if(t.offsetParent){t.focus();t.value='QA SV '+tag;t.dispatchEvent(new Event('input',{bubbles:true}));t.dispatchEvent(new Event('change',{bubbles:true}))}});
  },{pick,tag});
  const groups=await p.$$('[role=radiogroup], .rating-wrap, ul');
  // generic: click every radio input group by name
  const names=await p.$$eval('input[type=radio]',r=>[...new Set(r.filter(x=>x.offsetParent||x.parentElement.offsetParent).map(x=>x.name))]);
  for(const n of names){const r=await p.$$(`input[type=radio][name="${n}"]`);const el=r[Math.min(pick,r.length-1)];try{await el.check({force:true})}catch(e){try{await el.evaluate(x=>x.click())}catch(e2){}}}
  const cbs=await p.$$('input[type=checkbox]');if(cbs.length){try{await cbs[0].check({force:true})}catch(e){}}
  const txt=(await p.innerText('body')).replace(/\s+/g,' ');
  await p.screenshot({path:R+'/shots/resp-'+tag+'-p'+pg+'.png'});
  const btn=p.getByText(/^\s*(Next|Submit|Done)\s*$/i).locator('visible=true').last();
  if(!(await btn.count())){console.log('no next on page',pg,txt.slice(0,200));break}
  const label=(await btn.innerText().catch(()=>'')).trim();await btn.scrollIntoViewIfNeeded().catch(()=>{});await btn.click({force:true});await p.waitForTimeout(4000);
  const after=(await p.innerText('body')).replace(/\s+/g,' ');
  console.log('page',pg,'clicked',label,'->',after.slice(0,160));
  if(/thank|response has been|recorded/i.test(after))break}
 await b.close()})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
