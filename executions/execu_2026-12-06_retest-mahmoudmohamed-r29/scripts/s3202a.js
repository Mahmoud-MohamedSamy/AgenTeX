// list SLA policies + departments relevant to NDC-3202
const deps=L((await api('desk','GET','/desk/departments?limit=200')).j?.data);
const want=['QA RT26 VO Dept','QA AO Dept A','QA NDC Accounting','Customer Support'];
const out={depts:deps.filter(d=>want.includes(d.name)).map(d=>({id:d.id,name:d.name}))};
out.policies=[];for(const d of out.depts){const r=await api('desk','GET',`/desk/sla/policies?department_id=${d.id}`);for(const p of L(r.j?.data))out.policies.push({dept:d.name,id:p.id,name:p.name,active:p.is_active,trig:p.triggers&&Object.entries(p.triggers).filter(([k,v])=>v).map(([k])=>k).join('+'),targets:(p.targets||[]).map(t=>JSON.stringify(t.criteria).slice(0,200)+' R'+JSON.stringify(t.response)+' S'+JSON.stringify(t.resolution)+' '+t.calendar_mode)});}
const mods=L((await api('desk','GET','/modules')).j?.data);out.tk=mods.find(m=>m.moduleKey==='desk_tickets')?.id;
return out;
