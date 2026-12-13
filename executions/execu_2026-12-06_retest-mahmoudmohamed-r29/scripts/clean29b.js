const s=made.sh;const sh=await api('crm','GET',`/reporting/reports/${s.report}/shares`);const list=L(sh.j?.data);log('shares',sh.s,JSON.stringify(list.map(x=>({id:x.id,t:x.principal_type,p:x.principal_id,n:x.principal_name}))).slice(0,600));
for(const x of list.filter(x=>x.principal_id===s.group||/QA RT29/.test(x.principal_name||''))){const r=await api('crm','DELETE',`/reporting/reports/${s.report}/shares/${x.id}`);log('del share',x.id,r.s,E(r).slice(0,150));}
const g=await api('crm','DELETE',`/iam/groups/${s.group}`);log('group',g.s,E(g).slice(0,200));
let n=0;for(let i=0;i<10;i++){const ids=L((await api('crm','GET',`/modules/${made.fx}/records?limit=100`)).j?.data).map(r=>r.id);if(!ids.length)break;for(const id of ids){const r=await api('crm','DELETE',`/modules/${made.fx}/records/${id}`);if(r.s<300)n++;else log('rec',r.s,E(r).slice(0,150));}}
log('fx records deleted',n);const m=await api('crm','DELETE',`/modules/${made.fx}?cascade=true`);log('fx module',m.s,E(m).slice(0,200));
led('cleanup pass 2: group '+g.s+', fx records '+n+', fx module '+m.s);
