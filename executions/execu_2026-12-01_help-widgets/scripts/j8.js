const WT=S('ndc-staging-owner');const o={};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';await sleep(30000);
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
o.now=arr((await WT('GET',`/modules/${T}/records?limit=10&q=QA%20HW%20WT%20own`)).j?.data).map(flat).slice(0,3).map(f=>f.subject+' → '+(f.owner||'unassigned'));
o.rules=((await WT('GET',`/desk/assignment-rules?type=round_robin&department_id=${TECH}`)).j?.data?.rules||[]).map(r=>[r.name,r.is_active,r.sort_order]);
o.techAgents=(await WT('GET',`/desk/departments/${TECH}`)).j.data.agent_user_ids.includes('3445ec4a-020e-4f12-b156-dd2de7610164');
o.direct=((await WT('GET',`/desk/assignment-rules?type=direct`)).j?.data?.rules||[]).filter(r=>r.is_active).map(r=>r.name).slice(0,10);
return o;
