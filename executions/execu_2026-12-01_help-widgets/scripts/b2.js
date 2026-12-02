const O=P('owner');const u=await O('GET','/iam/users?app_key=desk&limit=100');
const A=P('agent');const r=await A('GET','/desk/departments?limit=5');
return {users:arr(u.j?.data).map(y=>[y.userId,y.email?.slice(0,4),y.profileNames,y.isOwner,y.status]),agentUid:A.uid(),agentDeptCall:r.s,ownerUid:O.uid()};
