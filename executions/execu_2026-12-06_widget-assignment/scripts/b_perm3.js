const A=S('Mahmoud TAVI');const u=arr((await A('GET','/iam/users?app_key=salesiq&limit=200')).j?.data).filter(x=>x.status!=='Invited');
const pr=arr((await A('GET','/iam/profiles?app_key=salesiq')).j?.data).map(p=>p.name+' '+p.profileId.slice(-3));
return {profiles:pr,active:u.map(x=>x.displayName+' | '+x.profileNames+' | '+x.status+' | '+x.userId.slice(0,8))};
