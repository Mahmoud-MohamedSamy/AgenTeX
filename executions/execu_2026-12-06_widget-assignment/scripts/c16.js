eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const IF=RUN+'/out/t16o-ids.json';const X=JSON.parse(fs.readFileSync(IF,'utf8'));
const t=await bySubj('QA HWA AI Booking › QA HWA AI Something else');if(!t)return 'not found';
const a=await O('GET','/desk/tickets/'+t.id+'/activity');const ev=(arr(a.j?.data).length?arr(a.j.data):(a.j?.data?.items||[]));const cr=ev.find(e=>e.action==='ticket.created');
X.tickets=[t.id];fs.writeFileSync(IF,JSON.stringify(X,null,1));
return {no:t.ticket_number,owner:NM(t.owner),atCreate:NM(cr?.summary?.initial?.owner_id),dept:t.department?.name||t.department_id,channel:t.channel,actions:ev.map(e=>e.action).slice(0,10)};
