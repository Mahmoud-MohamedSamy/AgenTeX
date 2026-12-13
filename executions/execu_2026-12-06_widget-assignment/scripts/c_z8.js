// prelude: open portal, define Z(method, path, body) for internal API
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/tickets',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(14000);
const Z=(m,p,b)=>page.evaluate(async([m,p,b])=>{const c=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const r=await fetch('/supportapi/zd/qaanywarehw/api/v1/'+p+(p.includes('?')?'&':'?')+'orgId=949796069',{method:m,headers:{'X-ZCSRF-TOKEN':'crmcsrfparam='+c,'orgId':'949796069','Content-Type':'application/json'},body:b?JSON.stringify(b):undefined});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}return{s:r.status,j,t:t.slice(0,1500)}},[m,p,b]);
const o={};const D='1467971000000006907';
const L=fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/docs/Credentials/ZOHO Accounts 12-6-2026.txt','utf8').split(/\r?\n/);const em=L[2].replace(/^[^:]*:\s*/,'').trim().split(/\s+/)[0];
const roles=await Z('GET','roles');o.roles=roles.s+' '+(roles.j?.data||[]).map(r=>r.id+' '+r.name).join(' | ').slice(0,300);
const prof=await Z('GET','profiles');const agentProf=(prof.j?.data||[]).find(p=>/^Agent$/i.test(p.name)||p.type==='Agent');o.prof=prof.s+' '+(prof.j?.data||[]).map(p=>p.id+' '+p.name).join(' | ').slice(0,300);
const role=(roles.j?.data||[]).find(r=>/CEO/i.test(r.name))||(roles.j?.data||[])[0];
const r=await Z('POST','agents',{firstName:'QA HWA',lastName:'Agent1',emailId:em,associatedDepartmentIds:[D],rolePermissionType:'Admin'==='x'?'Admin':'Custom',roleId:role?.id,profileId:agentProf?.id});
o.add=r.s+' '+mask(r.t.slice(0,400));if(r.s<300)ledger(`agent "QA HWA Agent1" (test user 1 from 12-6 file) added to portal qaanywarehw, id ${r.j?.id} — DELETE/deactivate at cleanup`);
return o;
