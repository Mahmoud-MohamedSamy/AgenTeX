const TK='88e8ea44-1658-4df3-9930-d0902b91073d',LF='9f189148-feb5-4d70-b1e8-5bd8de533d04';
const r=await api('desk','GET',`/modules/${TK}/records?limit=200`);log('meta',JSON.stringify(r.j?.meta),'len',L(r.j?.data).length,'keys',Object.keys(L(r.j?.data)[0]||{}).join(','));
const l=await api('crm','GET',`/modules/${LF}/records?limit=200`);log('lf meta',JSON.stringify(l.j?.meta),'len',L(l.j?.data).length);
const m=await api('crm','GET',`/modules/${LF}`);log('lf mod',JSON.stringify(m.j?.data).slice(0,300));
