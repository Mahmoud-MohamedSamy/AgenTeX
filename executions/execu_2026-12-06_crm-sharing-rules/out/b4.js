const {client,arr,fs}=require('./lib');
(async()=>{const o=client('ndc-staging-owner');const r=await o('GET','/iam/users?app_key=desk&per_page=300');fs.writeFileSync('baseline/users-desk-2026-12-06.json',JSON.stringify(r.j,null,1));console.log('desk users',r.s,arr(r.j.data).length);
const r2=await o('GET','/iam/users/d23fb4e0-248d-41f6-af60-d28885a7007e/groups');console.log('S groups',r2.s,JSON.stringify(r2.j&&r2.j.data).slice(0,300));})();
