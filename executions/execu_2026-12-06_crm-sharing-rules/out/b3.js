const {client,arr,fs}=require('./lib');
(async()=>{const o=client('ndc-staging-owner');
let r=await o('GET','/iam/users/d23fb4e0-248d-41f6-af60-d28885a7007e');console.log('GET user',r.s,r.t.replace(/"email":"[^"]*"/g,'"email":"<e>"').slice(0,1200));
r=await o('GET','/iam/users?app_key=crm&per_page=300');const l=arr(r.j.data);console.log('crm users',r.s,l.length);fs.writeFileSync('baseline/users-crm-2026-12-06.json',JSON.stringify(r.j,null,1));
const want=['d23fb4e0','3445ec4a','876ce871','e82f62cb','18ba78c4','5491656d','2a7c1bc4','9d182dfa','23f0f9d7','97be04b6','7e5e7c27'];
l.filter(u=>want.some(w=>u.userId.startsWith(w))).forEach(u=>console.log(u.userId.slice(0,8),u.displayName,u.profileNames,u.orgUnitId&&u.orgUnitId.slice(0,8),'rm',(u.reportingManagerId||'-').slice(0,8)));
})();
