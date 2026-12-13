const x=require('./sa.js');(async()=>{const a=await x.own('GET','/agents/'+x.AG);const d=a.j.data;console.log(Object.keys(d).join(','));console.log('principal',d.principal_user_id,'status',d.status,'dep',d.deployed_version_no);
x.st.principal=d.principal_user_id;x.save();
const u=await x.own('GET','/iam/users/'+d.principal_user_id+'?app_key=crm');console.log('user',u.s,JSON.stringify(u.j?.data||u.t).replace(/"email":"([^"]{3})[^"]*@/,'"email":"$1…@').slice(0,900));
const all=await x.own('GET','/iam/users?app_key=crm&limit=200');console.log('in crm users list',x.arr(all.j.data).some(z=>z.id===d.principal_user_id),x.arr(all.j.data).length);
})();
