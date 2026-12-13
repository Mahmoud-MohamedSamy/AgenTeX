const {client,arr,fs}=require('./lib');
(async()=>{const o=client('ndc-staging-owner');const b=require('../baseline/raw-2026-12-06.json');
const ous=arr(b.ou2.j.data).filter(x=>x.app_key==='crm');const om={};ous.forEach(x=>om[x.orgUnitId]=x);
const pr=(id)=>om[id]?om[id].name:id&&id.slice(0,8);
ous.sort((a,c)=>(a.path||'').localeCompare(c.path||'')).forEach(x=>console.log('OU','  '.repeat(x.depth),x.name,x.orgUnitId.slice(0,8)));
const ids={owner:'97be04b6-0a08-4883-aa51-e1650b11cab7',S:'d23fb4e0-248d-41f6-af60-d28885a7007e',M:'3445ec4a-020e-4f12-b156-dd2de7610164',TU1:'876ce871',QT1:'e82f62cb',MT:'18ba78c4',DT2:'5491656d',CES1:'2a7c1bc4',CES2:'9d182dfa',MTP:'23f0f9d7'};
const us=arr(b.users.j.data);const out={};
for(const [k,v] of Object.entries(ids)){const u=us.find(x=>x.userId.startsWith(v));const r=await o('GET','/iam/users/'+u.userId+'/profiles');const r2=await o('GET','/iam/users/'+u.userId);
 out[k]={id:u.userId,profiles:r.j&&r.j.data,user:r2.j&&r2.j.data};
 const ps=arr(r.j&&r.j.data);console.log(k,u.userId.slice(0,8),r.s,ps.map(p=>[p.appKey||p.app_key,p.name||p.profileName,pr(p.scopeId||p.scope_id||p.orgUnitId)].join('/')).join('; '));}
fs.writeFileSync('baseline/users-2026-12-06.json',JSON.stringify(out,null,1));
console.log(JSON.stringify(out.S.profiles).slice(0,600));console.log(Object.keys(out.S.user||{}).join(','));
})();
