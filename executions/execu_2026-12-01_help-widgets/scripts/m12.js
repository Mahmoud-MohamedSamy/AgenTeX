const WT=S('ndc-staging-owner');const t=JSON.parse(fs.readFileSync(RUN+'/out/r4-ticket.json','utf8'));const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
for(let i=0;i<12;i++){const r=arr((await WT('GET',`/desk/tickets/${t.id}/replies`)).j?.data);const inb=r.filter(x=>x.direction!=='outbound');
 const recent=arr((await WT('GET',`/modules/${T}/records?q=${encodeURIComponent('mmohamed@anyware.software')}&limit=10`)).j?.data).map(flat).filter(f=>(f.created_at||f.created_time||'')>='2026-12-03T11').map(f=>'#'+f.ticket_number+' '+f.subject);
 if(inb.length||recent.length)return {afterSec:i*15,inbound:inb.map(x=>({dir:x.direction,from:x.from_address,subj:x.subject,at:x.created_at})),newTickets:recent};await sleep(15000)}
return {afterSec:180,inbound:[],newTickets:[]};
