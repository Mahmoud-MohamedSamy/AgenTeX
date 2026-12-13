// New portal qaanywarehwa: find orgId, departments, roles, profiles; add test users 1 and 2 as agents. node c_zp3.js <state>
const path=require('path'),fs=require('fs');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const {chromium}=require(path.join(P,'node_modules/playwright-core'));const RUN=path.resolve(__dirname,'..');
const mask=t=>String(t).replace(/[\w.+-]+@[\w.-]+\.\w+/g,'<email>');
(async()=>{const b=await chromium.launch({headless:false,channel:'msedge'});const ctx=await b.newContext({storageState:process.argv[2],viewport:{width:1600,height:900}});const page=await ctx.newPage();
await page.goto('https://desk.zoho.com/agent/qaanywarehwa/anyware-qa/tickets/list/all-cases',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForTimeout(15000);
const html=await page.content();const orgId=(html.match(/orgId["']?\s*[:=]\s*["']?(\d{6,})/)||html.match(/"zgid"\s*:\s*"?(\d+)/)||[])[1];
const Z=(m,p,bd)=>page.evaluate(async([m,p,bd,org])=>{const c=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const r=await fetch('/supportapi/zd/qaanywarehwa/api/v1/'+p+(p.includes('?')?'&':'?')+'orgId='+org,{method:m,headers:{'X-ZCSRF-TOKEN':'crmcsrfparam='+c,'orgId':org,'Content-Type':'application/json'},body:bd?JSON.stringify(bd):undefined});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}return{s:r.status,j,t:t.slice(0,1500)}},[m,p,bd,orgId]);
const o={orgId};const d=await Z('GET','departments');o.depts=d.s+' '+(d.j?.data||[]).map(x=>x.id+' '+x.name).join(' | ');const D=(d.j?.data||[])[0]?.id;
const roles=await Z('GET','roles');const role=(roles.j?.data||[]).find(r=>/CEO/i.test(r.name))||(roles.j?.data||[])[0];o.role=role&&role.name;
const prof=await Z('GET','profiles');const ap=(prof.j?.data||[]).find(p=>/^Agent$/i.test(p.name));o.prof=ap&&ap.name;
const ag0=await Z('GET','agents?limit=50');o.agentsBefore=(ag0.j?.data||[]).map(a=>a.name+' '+a.status+' confirmed='+a.isConfirmed);
const L=fs.readFileSync(P+'/docs/Credentials/ZOHO Accounts 12-6-2026.txt','utf8').split(/\r?\n/);
for(const n of [2,3]){const em=L[n].replace(/^[^:]*:\s*/,'').trim().split(/\s+/)[0];
 const r=await Z('POST','agents',{firstName:'QA HWA',lastName:'Agent'+(n-1),emailId:em,associatedDepartmentIds:[D],rolePermissionType:'Custom',roleId:role?.id,profileId:ap?.id});
 o['add'+(n-1)]=r.s+' '+mask(r.t.slice(0,300));if(r.s<300)fs.appendFileSync(RUN+'/ledger.md',`- ${new Date().toISOString().slice(0,19)} LANE C ZOHO NEW TRIAL: agent "QA HWA Agent${n-1}" (test user ${n-1}) added to portal qaanywarehwa, id ${r.j?.id}\n`)}
await page.waitForTimeout(3000);const ag=await Z('GET','agents?limit=50');o.agentsAfter=(ag.j?.data||[]).map(a=>a.name+' | '+a.status+' | confirmed='+a.isConfirmed+' | id '+a.id);
fs.writeFileSync(RUN+'/out/zp3.json',mask(JSON.stringify(o,null,1)));console.log(mask(JSON.stringify(o,null,1)));await ctx.storageState({path:process.argv[2]});await b.close()})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
