// node bui.js <csvLabel> <script.js> — Lane B Playwright runner: own persistent profile per label (pw-b-*), CSV creds (never printed).
const { chromium } = require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright');
const fs=require('fs'),path=require('path');const RUN=path.resolve(__dirname,'..');const SCR='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad';
const label=process.argv[2];const OMNI='https://staging-omnichannel.taviportal.com',DESK='https://staging-desk.taviportal.com';
(async()=>{const ctx=await chromium.launchPersistentContext(SCR+'/pw-b-'+label.replace(/[^a-z0-9]/gi,'_'),{headless:!process.env.HEADED,viewport:{width:1440,height:900}});
 const page=ctx.pages()[0]||await ctx.newPage();const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const go=async u=>{await page.goto(u,{waitUntil:'domcontentloaded',timeout:90000}).catch(e=>console.error('goto',e.message.slice(0,100)));await sleep(3000)};
 const shot=async n=>{const f=path.join(RUN,'evidence','B',n+'.png');fs.mkdirSync(path.dirname(f),{recursive:true});await page.screenshot({path:f});return f};
 const text=async()=>page.evaluate(()=>document.body.innerText).catch(()=>'');
 async function signIn(base){const rows=fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/docs/Credentials/TAVI Desk Credentials.csv','utf8').split(/\r?\n/).slice(1).filter(Boolean).map(l=>l.split(','));const r=rows.find(x=>x[0]===label);const c={email:r[1].trim(),password:r.slice(2).join(',').trim()};
  await go((base||OMNI)+'/');await sleep(3000);if(!(await page.locator('input[type=email],input[name=email]').count()))return 'already '+page.url();
  const em=page.locator('input[type=email],input[name=email]').first();await em.waitFor({timeout:60000});await em.fill(c.email);
  const pw=page.locator('input[type=password]');if(!(await pw.count())){await page.keyboard.press('Enter');await pw.first().waitFor({timeout:60000})}
  await pw.first().fill(c.password);await page.keyboard.press('Enter');for(let i=0;i<30&&(await page.locator('input[type=password]').count());i++)await sleep(2000);await sleep(5000);return 'signed '+page.url()}
 try{const AF=Object.getPrototypeOf(async()=>{}).constructor;const out=await new AF('page','go','shot','text','sleep','fs','RUN','signIn','ctx','label','OMNI','DESK',fs.readFileSync(process.argv[3],'utf8'))(page,go,shot,text,sleep,fs,RUN,signIn,ctx,label,OMNI,DESK);
  console.log(JSON.stringify(out,null,1).replace(/eyJ[\w.-]{20,}/g,'<jwt>'))}catch(e){console.error('ERR',e.message.slice(0,300));await shot('_err-'+label.replace(/\W/g,'')+'-'+Date.now()).catch(()=>{})}finally{await ctx.close()}})();
