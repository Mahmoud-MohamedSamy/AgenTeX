const WT=S('ndc-staging-owner');const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets')?.id;const out=[];
for(let pg=1;pg<=8;pg++){const r=await WT('GET',`/modules/${T}/records?limit=200&page=${pg}`);const l=arr(r.j?.data);for(const x of l){const f=flat(x);if(/QA HW/.test(f.subject||''))out.push([f.ticket_number,f.subject])}if(l.length<200)break}
return {wtTicketsWithQAHW:out};
