// Probe: availability control for test user 1 (read-only clicks: open the profile/status menu and screenshot)
const fs=require('fs'),path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const {chromium}=require(path.join(P,'node_modules/playwright-core'));
const RUN=path.resolve(__dirname,'..'),ZD='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/zhwa';
const mask=s=>String(s).replace(/[\w.+-]+@[\w.-]+\.\w+/g,'<e>');
(async()=>{const b=await chromium.launch({headless:false,channel:'msedge'});const ctx=await b.newContext({storageState:ZD+'/zuser1-p.json',viewport:{width:1440,height:900}});const page=await ctx.newPage();
await page.goto('https://desk.zoho.com/agent/qaanywarehwa/anyware-qa/tickets/list/all-cases',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForTimeout(25000);
await page.screenshot({path:RUN+'/evidence/Z/zz3-u1-top.png'});
const cands=await page.evaluate(()=>[...document.querySelectorAll('[data-id],[aria-label],[title]')].filter(e=>e.offsetParent&&e.getBoundingClientRect().top<70).map(e=>{const r=e.getBoundingClientRect();return (e.getAttribute('data-id')||'')+' | '+(e.getAttribute('aria-label')||'')+' | '+(e.getAttribute('title')||'')+' @'+Math.round(r.x)+','+Math.round(r.y)}).filter(s=>/status|avail|online|offline|profile|user|avatar/i.test(s)).slice(0,20));
console.log(mask(JSON.stringify(cands,null,1)));await ctx.storageState({path:ZD+'/zuser1-p.json'});await b.close()})().catch(e=>{console.error('ERR',mask(e.message.split('\n')[0]));process.exit(1)});
