const O=P('owner');const o={};
for(const app of ['omnichannel','crm','']){const u=await O('GET','/iam/users?limit=100'+(app?'&app_key='+app:''),undefined,app?{'x-app-key':app}:{});o['users_'+(app||'none')]=u.s+' '+JSON.stringify(arr(u.j?.data).map(y=>[y.userId?.slice(0,8),y.email?.slice(0,4),y.profileNames]))}
const p=await O('GET','/iam/profiles?app_key=desk');o.profiles=p.s+' '+JSON.stringify(arr(p.j?.data).map(x=>[x.id,x.name,x.is_system])).slice(0,800);
const A=P('agent');const r=await A('GET','/desk/departments?limit=5');o.agent403=r.t.slice(0,300);
return o;
