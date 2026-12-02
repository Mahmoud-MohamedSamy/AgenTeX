// node ui.js <label> <script.js>  — Playwright runner; persistent profile per label in scratchpad; script gets page, go, shot, text, sleep, fs, RUN, signIn
const { chromium } = require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright');
const fs=require('fs'),path=require('path');const RUN=path.resolve(__dirname,'..');
const SCR='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad';
const label=process.argv[2];const BASES={owner:'https://desk.anyware.software',agent:'https://desk.anyware.software','stg-owner':'https://staging-desk.taviportal.com','stg-qa1':'https://staging-desk.taviportal.com','stg-agent':'https://staging-desk.taviportal.com','omni-owner':'https://omnichannel.taviportal.com','omni-agent':'https://omnichannel.taviportal.com'};const PRODL={'omni-owner':'owner','omni-agent':'agent'};const CSVL={'stg-owner':'ndc-staging-owner','stg-qa1':'QA Team 1','stg-agent':'Customer Experience Specialists 2'};
(async()=>{const ctx=await chromium.launchPersistentContext(SCR+'/pw-'+label.replace(/[^a-z0-9]/gi,'_'),{headless:process.env.HEADED?false:true,viewport:{width:1440,height:900},channel:process.env.CH||undefined,args:process.env.ARGS?process.env.ARGS.split(' '):[]});
 const page=ctx.pages()[0]||await ctx.newPage();const B=BASES[label]||label;
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));const go=async p=>{await page.goto(/^https?:/.test(p)?p:B+p,{waitUntil:process.env.GOWAIT||'domcontentloaded',timeout:90000});await sleep(2500)};
 const shot=async(n,o)=>{const f=path.join(RUN,'evidence',n+'.png');fs.mkdirSync(path.dirname(f),{recursive:true});await page.screenshot({path:f,...(o||{})});return f};
 const text=async()=>page.evaluate(()=>document.body.innerText);
 async function signIn(){let c;if(CSVL[label]){const rows=fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/docs/Credentials/TAVI Desk Credentials.csv','utf8').split(String.fromCharCode(10)).map(x=>x.trim()).slice(1).filter(Boolean).map(l=>l.split(','));const r=rows.find(x=>x[0]===CSVL[label]);c={email:r[1].trim(),password:r.slice(2).join(',').trim()}}else c=JSON.parse(fs.readFileSync(SCR+'/hw-prod/creds.json','utf8'))[PRODL[label]||label];await go('/login');
  if(!/login|sign/i.test(page.url()))return 'already';
  const em=page.locator('input[type=email],input[name=email]').first();await em.waitFor({timeout:60000});await em.fill(c.email);
  const pw=page.locator('input[type=password]');if(!(await pw.count())){await page.keyboard.press('Enter');await pw.first().waitFor({timeout:60000})}
  await pw.first().fill(c.password);await page.keyboard.press('Enter');await page.waitForURL(u=>!/login/.test(u.href),{timeout:90000}).catch(()=>{});await sleep(4000);return page.url()}
 try{const AF=Object.getPrototypeOf(async()=>{}).constructor;const out=await new AF('page','go','shot','text','sleep','fs','RUN','signIn','ctx',fs.readFileSync(process.argv[3],'utf8'))(page,go,shot,text,sleep,fs,RUN,signIn,ctx);
  console.log(JSON.stringify(out,null,1).replace(/eyJ[\w.-]{20,}/g,'<jwt>'))}catch(e){console.error('ERR',e.message);await shot('_err-'+Date.now()).catch(()=>{})}finally{await ctx.close()}})();
