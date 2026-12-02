const WT=S('ndc-staging-owner');const o={};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id,CON=mods.find(m=>m.moduleKey==='desk_contacts').id;
const tk=arr((await WT('GET',`/modules/${T}/records?limit=20&q=QA%20HW%20WT%20own`)).j?.data).map(flat).filter(f=>/^QA HW WT own widget/.test(f.subject||''));
o.tickets=[];for(const f of tk)o.tickets.push((f.ticket_number||'ctl')+':'+(await WT('DELETE',`/modules/${T}/records/${f.id}`)).s);
const cs=arr((await WT('GET',`/modules/${CON}/records?limit=20&q=qa.hw.wt`)).j?.data).map(flat).filter(f=>/^qa\.hw\.wt(guest|ctl)@example\.com$/.test(f.email||''));
o.contacts=[];for(const f of cs)o.contacts.push(f.email+':'+(await WT('DELETE',`/modules/${CON}/records/${f.id}`)).s);
const rules=(await WT('GET',`/desk/assignment-rules?type=round_robin&department_id=${TECH}`)).j?.data?.rules||[];const qa=rules.find(r=>r.name==='QA HW WT own widget rule');
if(qa)o.rule=(await WT('DELETE',`/desk/assignment-rules/${qa.id}?version=${qa.version}`)).s;
const after=(await WT('GET',`/desk/assignment-rules?type=round_robin&department_id=${TECH}`)).j?.data?.rules||[];o.orderNow=after.map(r=>r.name+'('+r.sort_order+')');
const want=['High Priority => Round Robin - Load Based - Dev Team 2 & QA Team 1','Round Robin_Sequential => QA Team 1, Dev Team 2'];
if(after.map(r=>r.name).join('|')!==want.join('|')){const ord=want.map(n=>after.find(r=>r.name===n)).filter(Boolean).map(r=>({id:r.id,version:r.version}));o.reorder=(await WT('PUT','/desk/assignment-rules/order',{type:'round_robin',department_id:TECH,rules:ord})).s}
ledger('CLEANUP STG: '+JSON.stringify(o).slice(0,600));return o;
