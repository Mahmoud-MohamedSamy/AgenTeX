const {client,arr,err,fs,sleep}=require('./lib');const ids=require('./ids.json');
const L=s=>{fs.appendFileSync('ledger.md','- '+new Date().toISOString().slice(11,19)+' '+s+'\n');console.log(s);};
(async()=>{const o=client('ndc-staging-owner');
for(const [k,ou] of [['S',ids.OU.hr],['X1',ids.OU.hr],['X2',ids.OU.hr],['X3',ids.OU.team1]]){const r=await o('PATCH','/iam/users/'+ids[k],{org_unit_id:ou});L(`PATCH org_unit ${k} -> ${ou.slice(0,8)} ${r.s} ${err(r)}`);}
await sleep(2000);
const c=await o('GET','/iam/users?app_key=crm&per_page=300');const d=await o('GET','/iam/users?app_key=desk&per_page=300');
for(const k of ['S','M','X1','X2','X3']){const u=arr(c.j.data).find(x=>x.userId===ids[k]);const v=arr(d.j.data).find(x=>x.userId===ids[k]);console.log(k,'CRM',u?u.profileNames+' '+u.orgUnitId.slice(0,8):'none','| DESK',v?v.profileNames+' '+v.orgUnitId.slice(0,8):'none');}
})();
