const TK='88e8ea44-1658-4df3-9930-d0902b91073d';const o=[];
for(const id of made.tickets.slice(0,10)){const r=await api('desk','GET',`/modules/${TK}/records/${id}`);const f=flat(r.j?.data?.data);const s=await api('desk','GET',`/desk/tickets/${id}/sla`);const d=s.j?.data||{};
o.push([f.subject,r.j?.data?.createdAt||f.created_at,d.state,d.policy?.name||'',(d.obligations||[]).map(x=>x.kind+':'+x.state+'@'+(x.started_at||'').slice(11,19)).join(' ')].join(' | '));}
return o;
