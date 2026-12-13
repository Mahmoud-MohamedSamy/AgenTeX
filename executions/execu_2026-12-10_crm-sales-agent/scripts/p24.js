const x=require('./sa.js');const fs=require('fs');(async()=>{const O=x.own;const P=x.arr((await O('GET','/iam/profiles?app_key=crm')).j.data).find(p=>p.name==='Sales Agent');x.st.saProfile=P.profileId;x.save();console.log(JSON.stringify(P));
const pp=await O('GET','/iam/profiles/'+P.profileId+'/permissions?app_key=crm');fs.writeFileSync(x.RUN+'/baseline/sales-agent-profile-perms.json',JSON.stringify(pp.j,null,1));
console.log('perms',pp.s,JSON.stringify(pp.j?.data).slice(0,1500));})();
