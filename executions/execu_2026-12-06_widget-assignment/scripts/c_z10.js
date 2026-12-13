// prelude: open portal, define Z(method, path, body) for internal API
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/tickets',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(14000);
const Z=(m,p,b)=>page.evaluate(async([m,p,b])=>{const c=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const r=await fetch('/supportapi/zd/qaanywarehw/api/v1/'+p+(p.includes('?')?'&':'?')+'orgId=949796069',{method:m,headers:{'X-ZCSRF-TOKEN':'crmcsrfparam='+c,'orgId':'949796069','Content-Type':'application/json'},body:b?JSON.stringify(b):undefined});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}return{s:r.status,j,t:t.slice(0,1500)}},[m,p,b]);
const o={};const D='1467971000000006907',MM='1467971000000139001',A1='1467971000000471001';
const crit=p=>({fieldConditions:[{fieldModule:'tickets',fieldName:'Subject',condition:'starts with',value:[p]}],pattern:'1'});
// contact
let c=await Z('POST','contacts',{lastName:'QA HWA Visitor',email:'qa.hwa.visitor@example.com'});o.contact=c.s;const CID=c.j?.id;if(CID)ledger('contact "QA HWA Visitor" '+CID+' — DELETE+PURGE');
// Z-01 direct rule -> A1 (unconfirmed) and a second one -> MM
const d1=await Z('POST','directAssignmentRules',{name:'QA HWA DA to MM',description:'QA',executeOptions:['CREATE'],status:'ACTIVE',targets:[{fromDepartmentId:D,toDepartmentId:D,agentId:MM,criteria:crit('QA HWA DA MM')}]});o.daMM=d1.s+' '+(d1.s>=300?d1.t.slice(0,300):d1.j?.id);if(d1.j?.id)ledger('direct rule "QA HWA DA to MM" '+d1.j.id+' — DELETE');
const d2=await Z('POST','directAssignmentRules',{name:'QA HWA DA to Agent1',description:'QA',executeOptions:['CREATE'],status:'ACTIVE',targets:[{fromDepartmentId:D,toDepartmentId:D,agentId:A1,criteria:crit('QA HWA DA A1')}]});o.daA1=d2.s+' '+(d2.s>=300?d2.t.slice(0,300):d2.j?.id);if(d2.j?.id)ledger('direct rule "QA HWA DA to Agent1" '+d2.j.id+' — DELETE');
const tk=[];for(const s of ['QA HWA DA MM web 1','QA HWA DA A1 web 1']){const t=await Z('POST','tickets',{subject:s,departmentId:D,contactId:CID,status:'Open',channel:'Web'});o['t_'+s]=t.s+' #'+t.j?.ticketNumber;if(t.j?.id){tk.push({id:t.j.id,n:t.j.ticketNumber,s});ledger(`ticket #${t.j.ticketNumber} "${s}" ${t.j.id} — TRASH+PURGE`)}await sleep(2000)}
await sleep(15000);for(const t of tk){const g=await Z('GET','tickets/'+t.id);o['owner_'+t.s]=(g.j?.assigneeId===MM?'MM':g.j?.assigneeId===A1?'Agent1':g.j?.assigneeId||'unassigned')+' channel='+g.j?.channel}
fs.writeFileSync(RUN+'/out/z-ids.json',JSON.stringify({CID,da:[d1.j?.id,d2.j?.id],tk}));
return o;
