eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const IF=RUN+'/out/t16o-ids.json';const X=JSON.parse(fs.readFileSync(IF,'utf8'));await sleep(5000);const out=[];
for(const s of ['QA HWA AI Booking › QA HWA AI Something else','QA HWA AI Booking › QA HWA AI Something else run2','QA HWA AI control no assistant']){const t=await bySubj(s);if(!t){out.push(s+': not found');continue}if(!X.tickets.includes(t.id))X.tickets.push(t.id);
 const a=await O('GET','/desk/tickets/'+t.id+'/activity');const ev=(arr(a.j?.data).length?arr(a.j.data):(a.j?.data?.items||[]));const cr=ev.find(e=>e.action==='ticket.created');
 out.push('#'+t.ticket_number+' "'+s+'" → now '+NM(t.owner)+', at create '+NM(cr?.summary?.initial?.owner_id)+'; events: '+ev.map(e=>e.action).reverse().join(', '))}
fs.writeFileSync(IF,JSON.stringify(X,null,1));return out;
