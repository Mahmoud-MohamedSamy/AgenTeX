const O=P('owner');const A=P('agent');const o={};const H={'x-app-key':'salesiq'};
// 1 tickets QA HW on main tenant
const tk=[];for(let pg=1;pg<=5;pg++){const r=await O('GET',`/modules/${TMOD}/records?limit=200&page=${pg}`);const l=arr(r.j?.data);for(const x of l){const f=flat(x);if(/^QA HW/.test(f.subject||''))tk.push(f)}if(l.length<200)break}
o.tickets=tk.length;o.del=[];for(const f of tk){const d=await O('DELETE',`/modules/${TMOD}/records/${f.id}`);o.del.push(f.ticket_number+':'+d.s)}
// 2 chat close + operator offline
const C='1f90e2f4-f35e-48b7-896d-2e1ae21701f6';o.chatClose=(await A('POST',`/salesiq/conversations/${C}/close`,{},H)).s;o.avail=(await A('PUT','/salesiq/operators/me/availability',{status:'offline'},H)).s;
// 3 rules
for(const id of ['7f0c798a-e0bc-4d0c-8d38-bf5ff43123aa','e024ff51-bc81-474b-8856-ddc1f8285c9a','73c34998-15d6-4246-bece-0e4e829deac0']){
 let v=null;for(const [t,d] of [['round_robin',SUPPORT],['round_robin',PUB]]){const l=(await O('GET',`/desk/assignment-rules?type=${t}&department_id=${d}`)).j?.data?.rules||[];const x=l.find(r=>r.id===id);if(x)v=x.version}
 o['rule_'+id.slice(0,4)]=v==null?'not found':(await O('DELETE',`/desk/assignment-rules/${id}?version=${v}`)).s}
// 4 Support agents back
o.support=(await O('PUT',`/desk/departments/${SUPPORT}/agents`,{agent_user_ids:[OWNID]})).s;
// 5 QA widget delete
o.widget=(await O('DELETE',WB)).s;
ledger('CLEANUP PROD: tickets '+tk.length+' deleted, chat closed, rules deleted, Support agents restored, QA widget deleted');
return o;
