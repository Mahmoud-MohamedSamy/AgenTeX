const O=P('owner');const r=await O('GET',`/help-centers/${HC}/served-departments`);
const u=await O('GET','/iam/users?app_key=desk&limit=100');
const users=arr(u.j?.data).map(x=>[x.id,x.email?.replace(/^(.{3}).*@/,'$1…@'),x.status,(x.roles||[]).map(r=>r.name||r).join('/'),x.desk_role||x.role?.name]);
const at=await O('GET','/desk/agents?limit=100');
return {served:r.s+' '+JSON.stringify(r.j?.data),users:u.s+' '+JSON.stringify(users),agents:at.s+' '+JSON.stringify(arr(at.j?.data).map(a=>[a.id||a.user_id,a.email?.replace(/^(.{3}).*@/,'$1…@'),a.status,a.is_active])).slice(0,1500)};
