// same-rank hierarchy check: NDC-style profiles, then revert. Ledger every write.
const R=require('./run.js');const {U,ids,led,err,sleep,arr}=R;
const PR={AMC:'2bff629b-9f14-4c95-8c49-f379385dfe58',BM:'288e9ec8-6ad8-4e8a-96b5-43a659a72c63',BS:'c2bcc6b1-9465-4842-bcb6-f747c0b608b7',ASST:'efb4f04e-9486-4013-8995-aaba847f96ef'};
const plan=[['M',PR.AMC,ids.OU.hr,'Area Manager Cairo(500)@HR'],['X1',PR.BM,ids.OU.team1,'Branch Manager(500)@Team1'],['X2',PR.BS,ids.OU.team1,'Branch Staff(100)@Team1'],['X3',PR.ASST,ids.OU.org,'NDC Sales Manager Assistants(300)@Organization']];
(async()=>{const A=U.ADM;const made=[];const out={};
try{
 for(const [k,p,ou,lab] of plan){const r=await A('POST','/iam/users/'+ids[k]+'/profiles',{profile_id:p,scope_id:ou,replace:true});led(`RK assign ${k} ${lab} ${r.s}`);console.log('assign',k,lab,r.s,err(r));
  const m=await A('PATCH','/iam/users/'+ids[k],{org_unit_id:ou});led(`RK ou ${k} ${m.s}`);}
 await sleep(3000);
 const c=await A('GET','/iam/users?app_key=crm&per_page=300');for(const k of ['M','X1','X2','X3']){const u=arr(c.j.data).find(x=>x.userId===ids[k]);console.log(k,u?u.profileNames+' @'+u.orgUnitId.slice(0,8):'none');}
 for(const k of ['M','X1','X2','X3']){const n='QA SR RK '+k;const x=await R.mkLead(k,n);made.push(n);led(`RK lead ${n} by ${k} ${x.s}`);console.log('lead',k,x.s,err(x));}
 await sleep(3000);
 const ow=['M','X1','X2','X3'];console.log('viewer\owner\t'+ow.join('\t'));
 for(const o of ow){const n='QA SR RK '+o;const g=await U.ADM('GET','/modules/'+R.LEADS+'/records/'+R.ST.recs[n]);const ownr=(JSON.stringify(g.j.data).match(/"(owner_id|owner)"[^}]{0,120}/)||[''])[0];console.log('owner of',o,ownr.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+/g,'<e>').slice(0,140));for(const v of ['X3','M']){const ac=await U.ADM('GET','/modules/'+R.LEADS+'/records/'+R.ST.recs[n]+'/access?user_id='+ids[v]);console.log(' access',v,'->',o,ac.s,JSON.stringify(ac.j&&ac.j.data).slice(0,260));}}
for(const v of ow){const row=[];for(const o of ow){const n='QA SR RK '+o;const a=await R.access(v,R.ST.recs[n],n,{edit:false,list:false});row.push(a.g);}out[v]=row;console.log(v+'\t\t'+row.join('\t'));}
}catch(e){console.log('ERR',e.message);}
finally{
 for(const n of made){const id=R.ST.recs[n];if(!id)continue;const d=await A('DELETE','/modules/'+R.LEADS+'/records/'+id);led(`RK delete ${n} ${d.s}`);}
 let r=await A('POST','/iam/users/'+ids.M+'/profiles',{profile_id:ids.P.manager,scope_id:ids.OU.hr,replace:true});led('RK restore M Manager@HR '+r.s);
 r=await A('PATCH','/iam/users/'+ids.M,{org_unit_id:ids.OU.hr});led('RK restore M ou HR '+r.s);
 for(const [k,p,ou] of plan.slice(1)){const d=await A('DELETE','/iam/users/'+ids[k]+'/profiles/'+p+'?scopeId='+ou);const m=await A('DELETE','/iam/users/'+ids[k]+'/memberships/crm');led(`RK revoke ${k} ${d.s}/${m.s}`);console.log('revoke',k,d.s,m.s);}
 R.save&&R.save();
}})();
