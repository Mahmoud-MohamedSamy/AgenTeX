// grant CRM profile to X1..X3 and move S to HR (Role-mode hierarchy setup). Ledger every write.
const {client,arr,err,fs,sleep}=require('./lib');const ids=require('./ids.json');
const L=s=>{fs.appendFileSync('ledger.md','- '+new Date().toISOString().slice(11,19)+' '+s+'\n');console.log(s);};
(async()=>{const o=client('ndc-staging-owner');
const plan=[['X1',ids.P.supervisor,ids.OU.hr],['X2',ids.P.user,ids.OU.hr],['X3',ids.P.user,ids.OU.team1],['S',ids.P.user,ids.OU.hr]];
for(const [k,p,ou] of plan){const r=await o('POST','/iam/users/'+ids[k]+'/profiles',{profile_id:p,scope_id:ou,replace:true});L(`assignProfile ${k} profile=${p.slice(-3)} ou=${ou.slice(0,8)} -> ${r.s} ${err(r)}`);}
await sleep(2000);
const c=await o('GET','/iam/users?app_key=crm&per_page=300');const d=await o('GET','/iam/users?app_key=desk&per_page=300');
for(const k of ['S','M','X1','X2','X3']){const u=arr(c.j.data).find(x=>x.userId===ids[k]);const v=arr(d.j.data).find(x=>x.userId===ids[k]);console.log(k,'CRM',u?u.profileNames+' '+u.orgUnitId.slice(0,8):'none','| DESK',v?v.profileNames+' '+v.orgUnitId.slice(0,8):'none');}
})();
