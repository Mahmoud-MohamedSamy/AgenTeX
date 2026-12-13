eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
const out={};
const rule=(await allRules('direct')).find(x=>x.name==='QA LAG');out.rule=rule;
const r=await O('GET',`/modules/${TM}/records?limit=12&sort=-created_at`);out.st=r.s;
let L=arr(r.j?.data).map(fl);
out.tickets=[];
for(const t of L){const a=await O('GET','/desk/tickets/'+t.id+'/activity');const ev=arr(a.j?.data).length?arr(a.j.data):(a.j?.data?.items||[]);const cr=ev.find(e=>e.action==='ticket.created');
 out.tickets.push({no:t.ticket_number,subj:t.subject,created:t.created_at||cr?.created_at,dept:t.department_id?.slice?.(0,8),channel:t.channel,owner:NM(t.owner_id),atCreate:NM(cr?.summary?.initial?.owner_id),ev:ev.map(e=>[e.created_at?.slice(11,19),e.action,e.summary?.rule_name||e.summary?.rule?.name||'',e.summary?.owner_id?NM(e.summary.owner_id):''].join(' ').trim())})}
return out;
