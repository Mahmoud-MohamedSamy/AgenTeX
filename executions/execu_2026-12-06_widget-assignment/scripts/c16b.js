eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const X=JSON.parse(fs.readFileSync(RUN+'/out/t16o-ids.json','utf8'));const id=X.tickets[0];
const a=await O('GET','/desk/tickets/'+id+'/activity');const ev=(arr(a.j?.data).length?arr(a.j.data):(a.j?.data?.items||[]));
const t=(await O('GET','/desk/tickets/'+id)).j.data;const ds=arr((await O('GET','/desk/departments')).j?.data);const dn=x=>(ds.find(d=>d.id===x)||{}).name||x;
return {dept:dn(t.department_id),ev:ev.map(e=>({a:e.action,at:e.created_at||e.occurred_at,by:NM(e.actor_id||e.user_id)||e.actor_type,s:JSON.stringify(e.summary||e.changes||{}).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,m=>dn(m)).slice(0,400)}))};
