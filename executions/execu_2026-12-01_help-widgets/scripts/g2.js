const O=P('owner');const o={};const t=Object.values(await ticketsByNum(O,['71']))[0];o.ticket=t;
const r=await O('GET',`/modules/${TMOD}/records/${t.id}`);o.recKeys=Object.keys(r.j?.data||{});o.extra=JSON.stringify(Object.fromEntries(Object.entries(r.j?.data||{}).filter(([k])=>!['data'].includes(k)))).slice(0,800);
for(const p of [`/desk/tickets/${t.id}`,`/desk/tickets/${t.id}/support-workspace`,`/desk/tickets/${t.id}/context`]){const x=await O('GET',p);o[p.split('/').pop()]=x.s+' '+x.t.slice(0,900)}
return o;
