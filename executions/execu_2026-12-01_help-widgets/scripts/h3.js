const A=P('agent');const H={'x-app-key':'salesiq'};const o={};const C='1f90e2f4-f35e-48b7-896d-2e1ae21701f6';
o.avail=(await A('PUT','/salesiq/operators/me/availability',{status:'online'},H)).t.slice(0,200);
const pick=await A('POST','/salesiq/conversations/bulk/assign-to-me',{conversation_ids:[C]},H);o.pick=pick.s+' '+pick.t.slice(0,250);
for(const b of [{text:'QA HW: hello from the Tavi support operator (test, please ignore).'},{content:'QA HW: hello from the Tavi support operator (test, please ignore).'},{body:'QA HW: hello from the Tavi support operator (test, please ignore).'}]){const m=await A('POST',`/salesiq/conversations/${C}/messages`,b,H);o['msg_'+Object.keys(b)[0]]=m.s+' '+m.t.slice(0,200);if(m.s<300)break}
const g=await A('GET',`/salesiq/conversations/${C}`,undefined,H);const d=g.j?.data||{};o.conv=JSON.stringify({status:d.status,owner:d.owner_name||d.operator_name||d.assigned_operator_name,visitor:d.visitor_display_name,email:d.visitor_email,dept:d.department_name,keys:Object.keys(d).slice(0,40)}).slice(0,800);
o.deskTicketOpts=(await A('GET',`/salesiq/conversations/${C}/desk-ticket/options`,undefined,H)).t.slice(0,400);
return o;
