const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const {chromium}=require(path.join(P,'node_modules/playwright-core'));
const RUN=path.resolve(__dirname,'..');const SS=RUN+'/screenshots/raw/';
const HOME='https://staging-crm.taviportal.com/help/hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw/';
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});const ctx=await b.newContext({viewport:{width:1280,height:900}});const p=await ctx.newPage();
await p.goto(HOME,{waitUntil:'networkidle',timeout:90000});
const links=await p.$$eval('a',as=>as.map(a=>[a.innerText.trim().slice(0,40),a.getAttribute('href')]).filter(x=>x[0]));console.log(JSON.stringify(links.slice(0,40)));
await p.screenshot({path:SS+'3189-hc-home.png'});await b.close()})().catch(e=>{console.error(e.message);process.exit(1)});
