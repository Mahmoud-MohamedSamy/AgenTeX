const PS=['51fcaaf4-ca80-4592-aa9a-2965cfa096a2','c4051519-bef2-43d6-a305-89357f78fa24'];
const r=await api('crm','GET','/workflow/approvals/queue?limit=100');log('meta',JSON.stringify(r.j?.meta));const d=L(r.j?.data);
const hit=d.filter(a=>PS.some(x=>JSON.stringify(a).includes(x)));log('hits',hit.length);for(const h of hit.slice(0,2))log(JSON.stringify(h).slice(0,700));
log('sample keys',Object.keys(d[0]||{}).join(','));
