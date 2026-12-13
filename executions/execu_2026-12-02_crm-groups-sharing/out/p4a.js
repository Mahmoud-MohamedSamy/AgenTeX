(async()=>{const {A,M,S,ids,ST,save,LEADS,mkLead,getLead,arr,err,led}=require('./lib2.js');
for(const [n,c] of [['M',M],['S',S]]){const r=await c('GET','/iam/me');const d=r.j&&r.j.data||{};const p=JSON.stringify(d).match(/"[a-z_:]*(export|report)[a-z_:]*"/gi)||[];console.log(n,r.s,[...new Set(p)].slice(0,30).join(' '));}
const x1=await mkLead(A,'QA SR EX Shared');const x2=await mkLead(A,'QA SR EX Hidden');console.log('create',x1.s,x2.s);
const sh=await A('PUT','/modules/'+LEADS+'/records/'+x1.id+'/shares',{shares:[{principal:{kind:'user',id:ids.m1515},access:'read'}],notify:false});console.log('share',sh.s,err(sh));
for(const [k,id] of [['shared',x1.id],['hidden',x2.id]]){const g=await getLead(M,id);console.log('M get',k,g._s);}
})();
