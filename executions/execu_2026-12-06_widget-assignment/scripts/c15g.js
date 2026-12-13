eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
const l=arr((await O('GET',`/modules/${TM}/records?limit=40&q=${encodeURIComponent('QA HWA GT')}`)).j?.data).map(fl).sort((a,b)=>String(a.created_time).localeCompare(String(b.created_time)));
const out=[];for(const x of l){const r=await O('GET','/desk/tickets/'+x.id+'/activity');const a=(arr(r.j?.data).length?arr(r.j.data):(r.j?.data?.items||[]));const cr=a.find(e=>e.action==='ticket.created');const asg=a.filter(e=>/assign|owner/i.test(e.action||''));
 out.push('#'+x.ticket_number+' '+String(x.created_time).slice(11,19)+' '+x.subject.slice(0,40).padEnd(40)+' → '+NM(x.owner).padEnd(10)+' initOwner='+NM(cr?.summary?.initial?.owner_id||cr?.details?.initial?.owner_id)+(asg.length?' later:'+asg.map(e=>e.action+'@'+String(e.created_at||e.occurred_at).slice(11,19)).join(','):''))}
return out;
