const O=P('owner');const t=await ticketsByNum(O,['94','95','96','97']);const out={};
for(const [n,f] of Object.entries(t)){out[n]={id:f.id,subject:f.subject,desc:String(f.description||'').replace(/<[^>]+>/g,' ').slice(0,400),dept:f.department_id,owner:f.owner_id||f.ticket_owner,created_by:f.created_by,source:f.source,channel:f.channel,contact:f.contact_name||f.contact_id,keys:Object.keys(f).filter(k=>/guid|context|path|meta/i.test(k))};}
return out;
