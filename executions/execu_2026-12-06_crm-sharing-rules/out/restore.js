const R=require('./run.js');const {U,ids,led,err,sleep,arr}=R;
(async()=>{const A=U.ADM;
let r=await A('POST','/iam/users/'+ids.S+'/profiles',{profile_id:ids.P.user,scope_id:ids.OU.org,replace:true});led('restore S profile User @Organization '+r.s);console.log('S profile',r.s,err(r));
r=await A('PATCH','/iam/users/'+ids.S,{org_unit_id:ids.OU.org});led('restore S org unit Organization '+r.s);console.log('S ou',r.s,err(r));
for(const [k,p,ou] of [['X1',ids.P.supervisor,ids.OU.hr],['X2',ids.P.user,ids.OU.hr],['X3',ids.P.user,ids.OU.team1]]){
 const d=await A('DELETE','/iam/users/'+ids[k]+'/profiles/'+p+'?scopeId='+ou);led('remove CRM profile '+k+' '+d.s);
 const m=await A('DELETE','/iam/users/'+ids[k]+'/memberships/crm');led('revoke CRM membership '+k+' '+m.s);console.log(k,'profile',d.s,err(d),'| membership',m.s,err(m));}
await sleep(2000);
const c=await A('GET','/iam/users?app_key=crm&per_page=300');const d=await A('GET','/iam/users?app_key=desk&per_page=300');
const bc=require('../baseline/users-crm-2026-12-06.json'),bd=require('../baseline/users-desk-2026-12-06.json');
const pick=(l,id)=>{const u=arr(l).find(x=>x.userId===id);return u?u.profileNames+'@'+u.orgUnitId.slice(0,8)+' rm '+(u.reportingManagerId||'-').slice(0,8):'none';};
for(const k of ['S','M','X1','X2','X3']){const now=[pick(c.j.data,ids[k]),pick(d.j.data,ids[k])],was=[pick(bc.data,ids[k]),pick(bd.data,ids[k])];console.log(k,'CRM',now[0],now[0]===was[0]?'OK':'DIFF was '+was[0],'| DESK',now[1],now[1]===was[1]?'OK':'DIFF was '+was[1]);}
console.log('crm user count',arr(c.j.data).length,'baseline',arr(bc.data).length);
})();
