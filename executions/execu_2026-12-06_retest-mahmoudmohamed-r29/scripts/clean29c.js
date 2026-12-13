const s=made.sh;const d=await api('crm','DELETE','/reporting/shares/'+s.repShare);log('share',d.s,E(d).slice(0,150));
const g=await api('crm','DELETE',`/iam/groups/${s.group}`);log('group',g.s,E(g).slice(0,200));led('cleanup pass 3: report share '+d.s+', group '+g.s);
