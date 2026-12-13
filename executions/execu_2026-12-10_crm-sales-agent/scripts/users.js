const {client,arr}=require('./lib.js');(async()=>{const c=client('ndc-staging-owner');
const u=await c('GET','/iam/users?app_key=crm&limit=200');const L=arr(u.j&&u.j.data!==undefined?u.j.data:u.j);
console.log('users',u.s,L.length);L.forEach(x=>console.log([x.display_name||x.full_name||x.name,(x.email||'').replace(/^(.{3}).*@/,'$1…@'),x.status,x.is_service_account||x.kind||x.user_type||''].join(' | ')));
const p=await c('GET','/iam/profiles?app_key=crm');const P=arr(p.j&&p.j.data!==undefined?p.j.data:p.j);console.log('profiles',p.s,P.map(x=>x.name).join(', '));})();
