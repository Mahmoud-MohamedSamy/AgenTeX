const A=P('agent');const H={'x-app-key':'salesiq'};const o={};const C='1f90e2f4-f35e-48b7-896d-2e1ae21701f6';
const m=await A('POST',`/salesiq/conversations/${C}/messages`,{content_type:'text',body:'QA HW: hello from the Tavi support operator (test, please ignore).'},H);o.msg=m.s+' '+m.t.slice(0,250);
const g=(await A('GET',`/salesiq/conversations/${C}`,undefined,H)).j?.data||{};o.conv={status:g.status,assigned:g.assigned_operator_id===AGID?'AG2':g.assigned_operator_id,dept:g.department_id===SUPPORT?'Support':g.department_id,missed_reason:g.missed_reason,feedback:g.feedback_status};
const vis=await A('GET',`/salesiq/visitors/${g.visitor_id}`,undefined,H);o.visitor=vis.s+' '+vis.t.replace(/"(email|phone)":"[^"]*"/g,'"$1":"…"').slice(0,500);
return o;
