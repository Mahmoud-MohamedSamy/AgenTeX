// J3: Wonder Travel assignment in a department where assignment works (Customer Support) — read state only
const WT=S('ndc-staging-owner');const o={};const CS='7e1ac409-58b0-41ab-97e1-0e7d5c8c5158';
o.prefs=(await WT('GET',`/desk/departments/${CS}/round-robin-preferences`)).j?.data;
o.rules=((await WT('GET',`/desk/assignment-rules?type=round_robin&department_id=${CS}`)).j?.data?.rules||[]).map(r=>[r.name,r.is_active,JSON.stringify(r.targets?.[0]?.criteria).slice(0,80)]);
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
const l=arr((await WT('GET',`/modules/${T}/records?limit=15&q=QA%20REG%20DK`)).j?.data).map(flat);o.recentDK=l.slice(0,6).map(f=>f.ticket_number+' '+f.subject+' dept='+(f.department||'').slice(0,8)+' owner='+(f.owner?'yes':'no'));
return o;
