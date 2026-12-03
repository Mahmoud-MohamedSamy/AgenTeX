const {chromium}=require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright-core');const SP='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/zhw';const fs=require('fs');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:false});const ctx=await b.newContext({storageState:SP+'/zstate2.json',viewport:{width:1440,height:900}});const page=await ctx.newPage();
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/tickets/list/all-cases',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForTimeout(15000);
const api=(m,p,bd,org)=>page.evaluate(async([m,p,bd,org])=>{const csrf=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const h={'X-ZCSRF-TOKEN':'crmcsrfparam='+csrf,'Content-Type':'application/json'};if(org)h.orgId=org;const r=await fetch(p,{method:m,headers:h,body:bd?JSON.stringify(bd):undefined,credentials:'include'});return{s:r.status,t:await r.text()}},[m,p,bd,org]);
const B='/supportapi/zd/qaanywarehw/api/v1/';const o={};
const orgs=await api('GET',B+'organizations');o.orgs=orgs.s+' '+orgs.t.slice(0,200);const ORG=(JSON.parse(orgs.t).data||[]).find(x=>/qaanywarehw/i.test(x.portalName||x.portalURL||''))?.id||(JSON.parse(orgs.t).data||[])[0]?.id;o.org=ORG;
const d=JSON.parse((await api('GET',B+'departments',null,ORG)).t);const DEP=d.data[0].id;o.dept=d.data.map(x=>x.name);
const em=await api('GET',B+'mailReplyAddress?departmentId='+DEP,null,ORG);o.replyAddr=em.s+' '+em.t.slice(0,300);
const c=await api('POST',B+'contacts',{lastName:'Mohamed (QA HW)',email:'mmohamed@anyware.software'},ORG);o.contact=c.s+' '+c.t.slice(0,120);let CID=c.s<300?JSON.parse(c.t).id:null;
if(!CID){const s=JSON.parse((await api('GET',B+'contacts/search?email=mmohamed@anyware.software',null,ORG)).t||'{}');CID=s.data?.[0]?.id}
const t=await api('POST',B+'tickets',{subject:'QA HW Zoho mail check 3 Dec',departmentId:DEP,contactId:CID,channel:'Web',description:'QA help widgets run: Zoho side of the reply email comparison. Will be deleted.'},ORG);o.ticket=t.s+' '+t.t.slice(0,160);const T=JSON.parse(t.t);
fs.writeFileSync(SP+'/zticket.json',JSON.stringify({org:ORG,dep:DEP,cid:CID,tid:T.id,num:T.ticketNumber}));return console.log(JSON.stringify(o,null,1));
})().catch(e=>console.log('ERR',e.message));
