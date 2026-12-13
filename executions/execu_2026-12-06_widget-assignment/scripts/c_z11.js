// prelude: open portal, define Z(method, path, body) for internal API
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/tickets',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(14000);
const Z=(m,p,b)=>page.evaluate(async([m,p,b])=>{const c=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const r=await fetch('/supportapi/zd/qaanywarehw/api/v1/'+p+(p.includes('?')?'&':'?')+'orgId=949796069',{method:m,headers:{'X-ZCSRF-TOKEN':'crmcsrfparam='+c,'orgId':'949796069','Content-Type':'application/json'},body:b?JSON.stringify(b):undefined});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}return{s:r.status,j,t:t.slice(0,1500)}},[m,p,b]);
const o={};const D='1467971000000006907',MM='1467971000000139001',A1='1467971000000471001';
const l=await Z('GET','directAssignmentRules?limit=20');o.da=(l.j?.data||[]).map(r=>r.id+' '+r.name);for(const r of (l.j?.data||[]).filter(r=>/QA HWA/.test(r.name)))ledger('direct rule "'+r.name+'" '+r.id+' — DELETE');
const rr=await Z('GET','roundRobinRules?departmentId='+D);o.rr=rr.s+' '+rr.t.slice(0,300);
for(const p of ['roundRobinPreferences?departmentId='+D,'departments/'+D+'/roundRobinPreferences','roundRobin/preferences?departmentId='+D,'assignmentSettings?departmentId='+D]){const x=await Z('GET',p);o['pref '+p.split('?')[0]]=x.s+' '+x.t.slice(0,300)}
const sk=await Z('GET','skills?departmentId='+D);o.skills=sk.s+' '+sk.t.slice(0,200);
const ag=await Z('GET','agents/'+A1);o.a1=ag.s+' confirmed='+ag.j?.isConfirmed+' status='+ag.j?.status;
return o;
