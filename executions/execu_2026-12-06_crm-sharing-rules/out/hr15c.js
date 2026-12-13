const R=require('./run.js');const {U,led,err,sleep}=R;const KEY='general.company.hierarchy.preference';
const pref=async()=>(await U.ADM('GET','/settings/resolved?app_key=general&key='+KEY+'&scope_type=Org')).j.data;
(async()=>{let p=await pref();console.log('now',p.value_json,p.version);
let r=await U.ADM('PUT','/settings/values',{app_key:'general',key:KEY,scope_type:'Org',scope_id:null,value_json:'"reporting"',expected_version:p.version});led('pref -> reporting (repro) '+r.s);console.log('to reporting',r.s,err(r),r.t.slice(0,200));
await sleep(2000);p=await pref();console.log('after',p.value_json,p.version);
r=await U.ADM('PUT','/settings/values',{app_key:'general',key:KEY,scope_type:'Org',scope_id:null,value_json:'"role"',expected_version:p.version});led('pref -> role (repro back) '+r.s);console.log('to role',r.s,err(r));
p=await pref();console.log('final',p.value_json,p.version);})();
