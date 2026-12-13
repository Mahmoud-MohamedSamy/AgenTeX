const fs=require('fs'),p=require('path');const R=fs.readFileSync(p.join(__dirname,'../results.tsv'),'utf8').trim().split('\n').slice(1).map(l=>{const [id,v,...n]=l.split('\t');return {id,v,n:n.join(' ')}});
const G={A:'Access',B:'Setup and settings',C:'Readiness',D:'Leads reaching the agent',E:'First email',F:'Approvals',G:'Conversations and lead page',H:'Replies and follow-ups',I:'Take over',J:'Covering',K:'Pause, delete, restore',L:'Activity and notifications',M:'Security',N:'Screens and accessibility',P:'Performance',Z:'Gaps vs your description and Zoho'};
const grp=id=>/^E2E/.test(id)?'End-to-end journeys':(G[id[0]]||'Other');
const data=R.map(r=>({...r,g:grp(r.id)}));
const html=fs.readFileSync(p.join(__dirname,'template.html'),'utf8').replace('/*DATA*/[]',JSON.stringify(data).replace(/</g,'\u003c'));
fs.writeFileSync(p.join(__dirname,'index.html'),html);const c={};for(const r of R)c[r.v]=(c[r.v]||0)+1;console.log(R.length,c);
