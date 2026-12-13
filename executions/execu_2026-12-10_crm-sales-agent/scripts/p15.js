const x=require('./sa.js');(async()=>{const O=x.own,SAMY='d23fb4e0-248d-41f6-af60-d28885a7007e';const S=x.as('Mahmoud Samy');
const row=async()=>{const u=x.arr((await O('GET','/agents/sales/access/users?page=1')).j.data.users).find(z=>z.user_id===SAMY);return JSON.stringify({o:u.overrides,e:u.effective,src:u.source,note:u.note});};
for(const b of [{overrides:{view:true}},{view:true,note:'QA SA'}]){const r=await O('PUT','/agents/sales/access/users/'+SAMY,b);console.log(JSON.stringify(b),'->',r.s,r.t.slice(0,300));console.log('  row',await row());const me=(await S('GET','/agents/sales/access/me')).j.data;console.log('  samy me view',me.view,me.source);}
await O('DELETE','/agents/sales/access/users/'+SAMY);console.log('reset row',await row());})();
