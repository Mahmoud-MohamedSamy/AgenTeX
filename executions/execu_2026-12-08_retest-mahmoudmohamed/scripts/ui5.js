const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const {chromium}=require(path.join(P,'node_modules/playwright-core'));
const RUN=path.resolve(__dirname,'..');const HOME='https://staging-crm.taviportal.com/help/hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw/';
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();
await p.goto(HOME,{waitUntil:'networkidle',timeout:90000});await p.waitForTimeout(2000);
const info=await p.evaluate(()=>{const el=document.elementFromPoint(1230,850);const hosts=[...document.querySelectorAll('*')].filter(e=>e.shadowRoot).map(e=>e.tagName+'#'+e.id);return{tag:el?.tagName,cls:String(el?.className).slice(0,80),aria:el?.getAttribute?.('aria-label'),hosts,iframes:[...document.querySelectorAll('iframe')].map(f=>f.src.slice(0,100)+' '+f.title)}});
console.log(JSON.stringify(info));await p.mouse.click(1230,850);await p.waitForTimeout(4000);
console.log(JSON.stringify(p.frames().map(f=>f.url().slice(0,120))));
await p.screenshot({path:RUN+'/screenshots/raw/3189-widget-open-try.png'});await b.close()})();
