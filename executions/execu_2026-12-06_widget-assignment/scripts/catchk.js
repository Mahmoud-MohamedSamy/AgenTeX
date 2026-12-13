eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
const L=arr((await O('GET',`/modules/${TM}/records?limit=40&q=${encodeURIComponent('QA HWA CAT')}`)).j?.data).map(fl).sort((a,b)=>a.ticket_number-b.ticket_number);
const out=[];for(const t of L){const a=await O('GET','/desk/tickets/'+t.id+'/activity');const ev=arr(a.j?.data).length?arr(a.j.data):(a.j?.data?.items||[]);const cr=ev.find(e=>e.action==='ticket.created');
out.push({no:t.ticket_number,id:t.id,s:t.subject,at:(cr?.created_at||'').slice(11,19),create:cr?.summary?.initial?.owner_id?cr.summary.initial.owner_id.slice(0,8):'NONE',now:t.owner?String(t.owner).slice(0,8):'NONE',cat:t.category||'',pri:t.priority||'',acts:ev.map(e=>e.action).join(',')})}
fs.writeFileSync(RUN+'/out/catchk.json',JSON.stringify(out,null,1));return out.map(x=>`#${x.no} ${x.s} | create=${x.create} now=${x.now} cat=${x.cat} pri=${x.pri} | ${x.acts}`);
