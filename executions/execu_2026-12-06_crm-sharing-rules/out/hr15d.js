const R=require('./run.js');const {U,ids,led,err,sleep}=R;const KEY='general.company.hierarchy.preference';
const pref=async()=>(await U.ADM('GET','/settings/resolved?app_key=general&key='+KEY+'&scope_type=Org')).j.data;
(async()=>{let r=await U.ADM('PATCH','/iam/users/'+ids.X3+'/reporting-manager',{reporting_manager_id:ids.S});led('X3 rm -> S (repro) '+r.s);
let p=await pref();r=await U.ADM('PUT','/settings/values',{app_key:'general',key:KEY,scope_type:'Org',scope_id:null,value_json:'"reporting"',expected_version:p.version});led('pref -> reporting (repro2) '+r.s);console.log('to reporting',r.s,err(r));
await sleep(2000);p=await pref();console.log('after',p.value_json,p.version);
r=await U.ADM('PUT','/settings/values',{app_key:'general',key:KEY,scope_type:'Org',scope_id:null,value_json:'"role"',expected_version:p.version});led('pref -> role (repro2 back) '+r.s);console.log('to role',r.s,err(r));
r=await U.ADM('PATCH','/iam/users/'+ids.X3+'/reporting-manager',{reporting_manager_id:null});led('X3 rm -> null '+r.s);
p=await pref();console.log('final',p.value_json,p.version);})();
