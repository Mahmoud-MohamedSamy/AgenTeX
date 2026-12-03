const {chromium}=require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright-core');const SP='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/zhw';const fs=require('fs');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:false});try{const ctx=await b.newContext({storageState:SP+'/zstate2.json',viewport:{width:1440,height:900}});const page=await ctx.newPage();
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/tickets/list/all-cases',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForTimeout(15000);
const Z=JSON.parse(fs.readFileSync(SP+'/zticket.json','utf8'));
const api=(m,p,bd)=>page.evaluate(async([m,p,bd,org])=>{const csrf=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const r=await fetch(p,{method:m,headers:{'X-ZCSRF-TOKEN':'crmcsrfparam='+csrf,'Content-Type':'application/json',orgId:org},body:bd?JSON.stringify(bd):undefined,credentials:'include'});return{s:r.status,t:await r.text()}},[m,p,bd,String(Z.org)]);
const B='/supportapi/zd/qaanywarehw/api/v1/';const o={num:Z.num};
const ra=JSON.parse((await api('GET',B+'mailReplyAddress?departmentId='+Z.dep)).t);o.replyAddrs=(ra.data||[]).map(x=>x.address+(x.isDepartmentDefault?' (default)':''));
const from=(ra.data||[]).find(x=>x.isDepartmentDefault)?.address||(ra.data||[])[0]?.address;

const th=JSON.parse((await api('GET',B+`tickets/${Z.tid}/threads`)).t||'{}');o.threads=(th.data||[]).map(x=>({dir:x.direction,from:x.fromEmailAddress,to:x.to,status:x.status,summary:(x.summary||'').slice(0,60)}));
console.log(JSON.stringify(o,null,1));}catch(e){console.log('ERR',e.message)}finally{await b.close()}})();
