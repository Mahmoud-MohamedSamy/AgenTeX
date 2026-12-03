const WT=S('ndc-staging-owner');const t=JSON.parse(fs.readFileSync(RUN+'/out/r4-ticket.json','utf8'));const o={};
for(const p of ['conversations','replies','timeline','threads','messages']){const r=await WT('GET',`/desk/tickets/${t.id}/${p}`);o[p]=r.s+' '+(r.s<300?r.t.replace(/"(body|content|body_html)[^,]*/g,'').slice(0,600):'')}
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
o.newTickets=arr((await WT('GET',`/modules/${T}/records?q=${encodeURIComponent('QA HW mail check')}&limit=10`)).j?.data).map(flat).map(f=>'#'+f.ticket_number+' '+f.subject+' '+f.email);return o;
