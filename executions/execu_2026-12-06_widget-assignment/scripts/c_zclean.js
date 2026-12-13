// prelude: open portal, define Z(method, path, body) for internal API
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/tickets',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(14000);
const Z=(m,p,b)=>page.evaluate(async([m,p,b])=>{const c=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const r=await fetch('/supportapi/zd/qaanywarehw/api/v1/'+p+(p.includes('?')?'&':'?')+'orgId=949796069',{method:m,headers:{'X-ZCSRF-TOKEN':'crmcsrfparam='+c,'orgId':'949796069','Content-Type':'application/json'},body:b?JSON.stringify(b):undefined});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}return{s:r.status,j,t:t.slice(0,1500)}},[m,p,b]);
const o={};const D='1467971000000006907';const ids=JSON.parse(fs.readFileSync(RUN+'/out/z-ids.json','utf8'));
const rl=await Z('GET','roundRobinRules?departmentId='+D);o.rr=[];for(const r of (rl.j?.data||[]).filter(x=>/QA HWA/.test(x.name)))o.rr.push(r.name+':'+(await Z('DELETE','roundRobinRules/'+r.ruleId)).s);
const dl=await Z('GET','directAssignmentRules?limit=50');o.da=[];for(const r of (dl.j?.data||[]).filter(x=>/QA HWA/.test(x.name)))o.da.push(r.name+':'+(await Z('DELETE','directAssignmentRules/'+r.ruleId)).s);
const sk=await Z('GET','skills?departmentId='+D);o.sk=[];for(const s of (sk.j?.data||[]).filter(x=>/QA HWA/.test(x.name)))o.sk.push(s.name+':'+(await Z('DELETE','skills/'+s.id)).s);
const st=await Z('GET','skillTypes?departmentId='+D);o.st=[];for(const s of (st.j?.data||[]).filter(x=>/QA HWA/.test(x.name)))o.st.push(s.name+':'+(await Z('DELETE','skillTypes/'+s.id)).s);
// all QA HWA tickets in the department
const tl=await Z('GET','tickets?limit=100&departmentId='+D);const tq=(tl.j?.data||[]).filter(t=>/^QA HWA/.test(t.subject));o.tickets=tq.map(t=>'#'+t.ticketNumber);
if(tq.length)o.trash=(await Z('POST','tickets/moveToTrash',{ticketIds:tq.map(t=>t.id)})).s;
if(ids.CID)o.contact=(await Z('POST','contacts/moveToTrash',{contactIds:[ids.CID]})).s;
o.agentDel=(await Z('DELETE','agents/1467971000000471001')).s;if(o.agentDel>=300){const r=await Z('POST','agents/deleteUnconfirmed',{agentIds:['1467971000000471001']});o.agentDel2=r.s+' '+r.t.slice(0,150)}
await sleep(6000);const rb=await Z('GET','recycleBin?limit=100');const items=(rb.j?.data||[]).filter(x=>/QA HWA/.test(JSON.stringify(x)));o.binFound=items.length;o.binKinds=[...new Set(items.map(x=>x.module||x.type||x.entityName))];
if(items.length)o.purge=(await Z('POST','recycleBin/delete',{ids:items.map(x=>x.id)})).s;
await sleep(4000);const rb2=await Z('GET','recycleBin?limit=100');o.binLeft=(rb2.j?.data||[]).filter(x=>/QA HWA/.test(JSON.stringify(x))).length;
const ag=await Z('GET','agents?limit=50');o.agentsNow=(ag.j?.data||[]).map(a=>a.name);
ledger('CLEANUP: '+JSON.stringify(o).slice(0,700));return o;
