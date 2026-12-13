// prelude: open portal, define Z(method, path, body) for internal API
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/tickets',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(14000);
const Z=(m,p,b)=>page.evaluate(async([m,p,b])=>{const c=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const r=await fetch('/supportapi/zd/qaanywarehw/api/v1/'+p+(p.includes('?')?'&':'?')+'orgId=949796069',{method:m,headers:{'X-ZCSRF-TOKEN':'crmcsrfparam='+c,'orgId':'949796069','Content-Type':'application/json'},body:b?JSON.stringify(b):undefined});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}return{s:r.status,j,t:t.slice(0,1500)}},[m,p,b]);
const o={};const D='1467971000000006907',MM='1467971000000139001';const ids=JSON.parse(fs.readFileSync(RUN+'/out/z-ids.json','utf8'));
const rl=await Z('GET','roundRobinRules?departmentId='+D);o.rules=(rl.j?.data||[]).map(r=>JSON.stringify(r).slice(0,400));const rule=(rl.j?.data||[]).find(x=>/QA HWA RR seq/.test(x.name));
if(rule){ids.rr=rule.ruleId||rule.id;ledger('RR rule "QA HWA RR seq" '+ids.rr+' (created via UI; Sequential; Mahmoud Mohamed only — QA HWA Agent1 not offered, unconfirmed) — DELETE')}
const me=await Z('GET','agents/'+MM);o.mmAvail=JSON.stringify(Object.fromEntries(Object.entries(me.j||{}).filter(([k])=>/online|avail|channel|status/i.test(k))));
const tk=[];for(const s of ['QA HWA RR on 1','QA HWA RR on 2']){const t=await Z('POST','tickets',{subject:s,departmentId:D,contactId:ids.CID,status:'Open',channel:'Web'});if(t.j?.id){tk.push({id:t.j.id,n:t.j.ticketNumber,s});ledger(`ticket #${t.j.ticketNumber} "${s}" ${t.j.id} — TRASH+PURGE`)}await sleep(4000)}
await sleep(25000);for(const t of tk){const g=await Z('GET','tickets/'+t.id);o['#'+t.n]=(g.j?.assigneeId===MM?'MM':g.j?.assigneeId||'unassigned')}
// earlier unassigned tickets #104-110 created before rule
ids.tk.push(...tk);fs.writeFileSync(RUN+'/out/z-ids.json',JSON.stringify(ids));
const av=await Z('GET','agentAvailability?departmentId='+D);o.avail=av.s+' '+av.t.slice(0,400);
return o;
