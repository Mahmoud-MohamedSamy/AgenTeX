const fs=require('fs');let s=fs.readFileSync(__dirname+'/rk3.js','utf8');const rep=(a,b)=>{if(!s.includes(a))throw new Error('missing: '+a.slice(0,50));s=s.split(a).join(b);};
rep("'NDC Sales Manager Assistants':600,","");rep("RK3","RK4");
const pre=`const ASST=pid('NDC Sales Manager Assistants');
 const eff0=await A('GET','/iam/profiles/'+ASST+'/effective');fs.writeFileSync('baseline/asst-effective-before.json',JSON.stringify(eff0.j,null,1));
 let q=await A('PATCH','/iam/profiles/'+ASST,{parent_profile_id:pid('NDC Sales Manager'),apply_parent:true});led('RK4 Assistants parent -> NDC Sales Manager '+q.s);console.log('move parent',q.s,err(q));
 q=await A('PATCH','/iam/profiles/'+ASST,{rank:600,apply_rank:true});led('RK4 Assistants rank 300->600 '+q.s);console.log('assistants rank 600',q.s,err(q));
 const eff1=await A('GET','/iam/profiles/'+ASST+'/effective');const norm=j=>JSON.stringify(j&&j.data);console.log('effective permissions same after move:',norm(eff0.j)===norm(eff1.j),'| sizes',norm(eff0.j).length,norm(eff1.j).length);
 if(norm(eff0.j)!==norm(eff1.j))fs.writeFileSync('baseline/asst-effective-after.json',JSON.stringify(eff1.j,null,1));
 const chk=arr(`;
rep(" const chk=arr(",pre);
rep("Object.keys(NEW).map(n=>n+'='+chk","Object.keys(NEW).concat(['NDC Sales Manager Assistants']).map(n=>n+'='+chk");
const post=`finally{
 {const ASST=pid('NDC Sales Manager Assistants');let z=await A('PATCH','/iam/profiles/'+ASST,{rank:300,apply_rank:true});led('RK4 revert Assistants rank 300 '+z.s);
 z=await A('PATCH','/iam/profiles/'+ASST,{parent_profile_id:base.find(y=>y.name==='NDC Sales Manager Assistants').parentProfileId,apply_parent:true});led('RK4 revert Assistants parent '+z.s);console.log('revert assistants',z.s,err(z));
 const effB=await A('GET','/iam/profiles/'+ASST+'/effective');console.log('assistants permissions = baseline:',JSON.stringify(effB.j.data)===JSON.stringify(JSON.parse(fs.readFileSync('baseline/asst-effective-before.json')).data));}
`;
rep("finally{\n",post);
rep("return !f||f.rank!==b.rank;","return !f||f.rank!==b.rank||f.parentProfileId!==b.parentProfileId;");
fs.writeFileSync(__dirname+'/rk4.js',s);console.log('ok');
