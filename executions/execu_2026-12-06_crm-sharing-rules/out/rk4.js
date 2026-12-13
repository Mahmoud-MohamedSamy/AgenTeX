// trial: NDC profile ranks falling down the tree, rerun NDC matrix + generic HR matrix, then revert everything.
const R=require('./run.js');const {U,ids,led,err,sleep,arr}=R;const fs=require('fs');
const base=arr(JSON.parse(fs.readFileSync('baseline/profiles-crm-2026-12-06.json')).data);const pid=n=>base.find(x=>x.name===n).profileId;const brank=n=>base.find(x=>x.name===n).rank;
const NEW={'NDC Sales Manager':650,'Area Manager Cairo':550,'Area Manager Delta':550,'Area Manager Saudi Arabia':550,'Area Manager UAE':550,'Area Manager Upper Egypt':550,'Branch Manager':500};
const plan=[['S','NDC Sales Manager',ids.OU.org],['X3','NDC Sales Manager Assistants',ids.OU.org],['M','Area Manager Cairo',ids.OU.hr],['X1','Branch Manager',ids.OU.team1],['X2','Branch Staff',ids.OU.team1]];
const EXP={S:['S','X3','M','X1','X2'],X3:['X3','M','X1','X2'],M:['M','X1','X2'],X1:['X1','X2'],X2:['X2']};
const ow=['S','X3','M','X1','X2'];
async function grid(tag,exp,pref){const made=[];const bad=[];
 for(const k of ow){const n=pref+k;const x=await R.mkLead(k,n);made.push(n);led(`RK4 lead ${n} ${x.s}`);if(x.s!==201)console.log('lead fail',k,x.s,err(x));}
 await sleep(3000);console.log(tag);console.log('viewer\owner\t'+ow.join('\t'));
 for(const v of ow){const row=[];for(const o of ow){const n=pref+o;const a=await R.access(v,R.ST.recs[n],n,{edit:false,list:false});row.push(a.g===200?'sees':a.g===403?'-':a.g);if((a.g===200)!==exp[v].includes(o))bad.push(v+'->'+o+' got '+a.g);}console.log(v+'\t\t'+row.join('\t'));}
 console.log('mismatch vs expected:',bad.length?bad.join('; '):'none');
 for(const n of made){const d=await U.ADM('DELETE','/modules/'+R.LEADS+'/records/'+R.ST.recs[n]);led(`RK4 delete ${n} ${d.s}`);}return bad;}
(async()=>{const A=U.ADM;
try{
 for(const [n,r] of Object.entries(NEW)){const p=await A('PATCH','/iam/profiles/'+pid(n),{rank:r,apply_rank:true});led(`RK4 rank ${n} ${brank(n)}->${r} ${p.s}`);console.log('rank',n,brank(n),'->',r,p.s,err(p));}
const ASST=pid('NDC Sales Manager Assistants');
 const eff0=await A('GET','/iam/profiles/'+ASST+'/effective');fs.writeFileSync('baseline/asst-effective-before.json',JSON.stringify(eff0.j,null,1));
 let q=await A('PATCH','/iam/profiles/'+ASST,{parent_profile_id:pid('NDC Sales Manager'),apply_parent:true});led('RK4 Assistants parent -> NDC Sales Manager '+q.s);console.log('move parent',q.s,err(q));
 q=await A('PATCH','/iam/profiles/'+ASST,{rank:600,apply_rank:true});led('RK4 Assistants rank 300->600 '+q.s);console.log('assistants rank 600',q.s,err(q));
 const eff1=await A('GET','/iam/profiles/'+ASST+'/effective');const norm=j=>JSON.stringify(j&&j.data);console.log('effective permissions same after move:',norm(eff0.j)===norm(eff1.j),'| sizes',norm(eff0.j).length,norm(eff1.j).length);
 if(norm(eff0.j)!==norm(eff1.j))fs.writeFileSync('baseline/asst-effective-after.json',JSON.stringify(eff1.j,null,1));
 const chk=arr((await A('GET','/iam/profiles?app_key=crm')).j.data);console.log('now:',Object.keys(NEW).concat(['NDC Sales Manager Assistants']).map(n=>n+'='+chk.find(x=>x.name===n).rank).join(', '));
 for(const [k,n,ou] of plan){const r=await A('POST','/iam/users/'+ids[k]+'/profiles',{profile_id:pid(n),scope_id:ou,replace:true});const m=await A('PATCH','/iam/users/'+ids[k],{org_unit_id:ou});led(`RK4 assign ${k} ${n} ${r.s}/${m.s}`);}
 await sleep(3000);
 await grid('A) NDC profiles with new ranks (S=NDC SM@Org, X3=Assistants@Org, M=AM Cairo@HR, X1=BM@Team1, X2=Branch Staff@Team1)',EXP,'QA SR RK4 ');
 // B) generic profiles (as in the HR regression) under new NDC ranks: must equal HR-01
 const gp=[['S',ids.P.user,ids.OU.hr],['X3',ids.P.user,ids.OU.team1],['M',ids.P.manager,ids.OU.hr],['X1',ids.P.supervisor,ids.OU.hr],['X2',ids.P.user,ids.OU.hr]];
 for(const [k,p,ou] of gp){const r=await A('POST','/iam/users/'+ids[k]+'/profiles',{profile_id:p,scope_id:ou,replace:true});const m=await A('PATCH','/iam/users/'+ids[k],{org_unit_id:ou});led(`RK4 generic ${k} ${r.s}/${m.s}`);}
 await sleep(3000);
 await grid('B) generic Manager/Supervisor/User setup (HR-01 reference)',{M:['M','X1','S','X2','X3'],X1:['X1','S','X2','X3'],S:['S'],X2:['X2'],X3:['X3']},'QA SR RK4G ');
}catch(e){console.log('ERR',e.message);}
finally{
 {const ASST=pid('NDC Sales Manager Assistants');let z=await A('PATCH','/iam/profiles/'+ASST,{rank:300,apply_rank:true});led('RK4 revert Assistants rank 300 '+z.s);
 z=await A('PATCH','/iam/profiles/'+ASST,{parent_profile_id:base.find(y=>y.name==='NDC Sales Manager Assistants').parentProfileId,apply_parent:true});led('RK4 revert Assistants parent '+z.s);console.log('revert assistants',z.s,err(z));
 const effB=await A('GET','/iam/profiles/'+ASST+'/effective');console.log('assistants permissions = baseline:',JSON.stringify(effB.j.data)===JSON.stringify(JSON.parse(fs.readFileSync('baseline/asst-effective-before.json')).data));}
 for(const n of Object.keys(NEW)){const p=await A('PATCH','/iam/profiles/'+pid(n),{rank:brank(n),apply_rank:true});led(`RK4 revert rank ${n} ->${brank(n)} ${p.s}`);}
 let r=await A('POST','/iam/users/'+ids.M+'/profiles',{profile_id:ids.P.manager,scope_id:ids.OU.hr,replace:true});await A('PATCH','/iam/users/'+ids.M,{org_unit_id:ids.OU.hr});led('RK4 restore M '+r.s);
 r=await A('POST','/iam/users/'+ids.S+'/profiles',{profile_id:ids.P.user,scope_id:ids.OU.org,replace:true});await A('PATCH','/iam/users/'+ids.S,{org_unit_id:ids.OU.org});led('RK4 restore S '+r.s);
 for(const k of ['X1','X2','X3']){const c=arr((await A('GET','/iam/users?app_key=crm&per_page=300')).j.data).find(x=>x.userId===ids[k]);
  if(c){const plist=await A('GET','/iam/users/'+ids[k]+'/profiles');for(const p of arr(plist.j&&plist.j.data))await A('DELETE','/iam/users/'+ids[k]+'/profiles/'+(p.profileId||p.profile_id)+'?scopeId='+(p.scopeId||p.scope_id));}
  const m=await A('DELETE','/iam/users/'+ids[k]+'/memberships/crm');led(`RK4 revoke ${k} ${m.s}`);}
 const fin=arr((await A('GET','/iam/profiles?app_key=crm')).j.data);const rd=base.filter(b=>{const f=fin.find(x=>x.profileId===b.profileId);return !f||f.rank!==b.rank||f.parentProfileId!==b.parentProfileId;});console.log('profile ranks differing from baseline:',rd.length);
 const c=await A('GET','/iam/users?app_key=crm&per_page=300');const bc=require('../baseline/users-crm-2026-12-06.json');const pick=(l,id)=>{const u=arr(l).find(x=>x.userId===id);return u?u.profileNames+'@'+u.orgUnitId.slice(0,8):'none';};
 console.log('users:',['S','M','X1','X2','X3'].map(k=>{const n=pick(c.j.data,ids[k]);return k+' '+(n===pick(bc.data,ids[k])?'OK':'DIFF '+n);}).join(', '),'| count',arr(c.j.data).length);
 R.save&&R.save();}})();
