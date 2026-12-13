eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
const out={};const r=await O('GET',`/modules/${TM}/records?limit=8&sort=-created_at`);const L=arr(r.j?.data).map(fl);
out.fields=Object.keys(L[0]).filter(k=>/owner|assign|creat|depart/i.test(k));
const u=await O('GET','/iam/users/3445ec4a-020e-4f12-b156-dd2de7610164?app_key=desk');out.agent=u.s+' '+(u.j?.data?.name||u.j?.data?.full_name||u.j?.data?.display_name||'');
out.t=[];
for(const t of L){const d=(await O('GET','/desk/tickets/'+t.id)).j?.data||{};const a=await O('GET','/desk/tickets/'+t.id+'/activity');const ev=arr(a.j?.data).length?arr(a.j.data):(a.j?.data?.items||[]);
 out.t.push({no:t.ticket_number,subj:t.subject,created:(d.created_at||'').slice(11,19),owner:(d.owner_id||d.assignee_id||d.owner?.id||'none').slice(0,8),dept:(d.department_id||'').slice(0,8),contact:(d.contact_id||'').slice(0,8),ev:ev.map(e=>(e.created_at||e.at||'').slice(11,19)+' '+e.action+' '+JSON.stringify(e.summary||{}).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,m=>m.slice(0,8)).slice(0,260))})}
return out;
