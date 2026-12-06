const {chromium}=require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright-core');const SP='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/zhw';const fs=require('fs');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:false});const o={};try{const ctx=await b.newContext({storageState:SP+'/zstate2.json'});const page=await ctx.newPage();
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForTimeout(12000);
o.r=await page.evaluate(async()=>{const c=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const h={'X-ZCSRF-TOKEN':'crmcsrfparam='+c,'Content-Type':'application/json'};const out={};
const f=async(m,u,body)=>{const r=await fetch(u,{method:m,headers:h,body:body?JSON.stringify(body):undefined,credentials:'include'});return r.status+' '+(await r.text()).slice(0,200)};
for(const v of ['false','disabled','inactive',0]){out['off_'+v]=await f('POST','/supportapi/zd/qaanywarehw/api/v1/zohogc/updateGCStatus?orgId=949796069',{status:v});if(out['off_'+v].startsWith('200'))break}
out.st=await f('GET','/supportapi/zd/qaanywarehw/api/v1/zohogc?orgId=949796069');return out});
fs.writeFileSync(SP+'/zstate2.json',JSON.stringify(await ctx.storageState()));}catch(e){o.err=e.message.slice(0,300)}finally{await b.close()}console.log(JSON.stringify(o,null,1))})();
