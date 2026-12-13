const A=S('Mahmoud TAVI');const o={};
for(const p of ['/iam/users?app_key=salesiq&limit=200','/iam/profiles?app_key=salesiq','/iam/me','/iam/me/permissions?app_key=salesiq']){const r=await A('GET',p);o[p]=r.s+' '+r.t.slice(0,600)}
return o;
