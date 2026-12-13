// prelude: open portal, define Z(method, path, body) for internal API
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/tickets',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(14000);
const Z=(m,p,b)=>page.evaluate(async([m,p,b])=>{const c=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const r=await fetch('/supportapi/zd/qaanywarehw/api/v1/'+p+(p.includes('?')?'&':'?')+'orgId=949796069',{method:m,headers:{'X-ZCSRF-TOKEN':'crmcsrfparam='+c,'orgId':'949796069','Content-Type':'application/json'},body:b?JSON.stringify(b):undefined});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}return{s:r.status,j,t:t.slice(0,1500)}},[m,p,b]);
const o={};const D='1467971000000006907',MM='1467971000000139001',A1='1467971000000471001';const ids=JSON.parse(fs.readFileSync(RUN+'/out/z-ids.json','utf8'));
const l=await Z('GET','directAssignmentRules?limit=20');o.daKeys=Object.keys((l.j?.data||[])[0]||{}).join(',');o.daFirst=JSON.stringify((l.j?.data||[])[0]).slice(0,300);
const crit=p=>({fieldConditions:[{fieldModule:'tickets',fieldName:'Subject',condition:'starts with',value:[p]}],pattern:'1'});
// Z-02 RR over MM + A1
const r=await Z('POST','roundRobinRules',{name:'QA HWA RR seq',departmentId:D,executeOn:['CREATE'],status:'ACTIVE',targets:[{criteria:crit('QA HWA RR'),agentIds:[MM,A1],assignmentType:'SEQUENTIAL'}]});o.rrBoth=r.s+' '+r.t.slice(0,300);
let rid=r.j?.id;if(r.s>=300){const r2=await Z('POST','roundRobinRules',{name:'QA HWA RR seq',departmentId:D,executeOn:['CREATE'],status:'ACTIVE',targets:[{criteria:crit('QA HWA RR'),agentIds:[MM],assignmentType:'SEQUENTIAL'}]});o.rrMM=r2.s+' '+r2.t.slice(0,300);rid=r2.j?.id}
const rl=await Z('GET','roundRobinRules?departmentId='+D);o.rrList=rl.t.slice(0,500);for(const x of (rl.j?.data||[]))ledger('RR rule "'+x.name+'" '+(x.id||x.ruleId)+' — DELETE');
const tk=[];for(const s of ['QA HWA RR web 1','QA HWA RR web 2','QA HWA RR web 3']){const t=await Z('POST','tickets',{subject:s,departmentId:D,contactId:ids.CID,status:'Open',channel:'Web'});if(t.j?.id){tk.push({id:t.j.id,n:t.j.ticketNumber,s});ledger(`ticket #${t.j.ticketNumber} "${s}" ${t.j.id} — TRASH+PURGE`)}await sleep(3000)}
await sleep(20000);for(const t of tk){const g=await Z('GET','tickets/'+t.id);o['#'+t.n]=(g.j?.assigneeId===MM?'MM':g.j?.assigneeId===A1?'Agent1':g.j?.assigneeId||'unassigned')}
ids.tk.push(...tk);fs.writeFileSync(RUN+'/out/z-ids.json',JSON.stringify(ids));
const ag=await Z('GET','agents/'+MM);o.mmKeys=Object.keys(ag.j||{}).filter(k=>/status|online|avail|presence/i.test(k)).map(k=>k+'='+ag.j[k]).join(' ');
return o;
