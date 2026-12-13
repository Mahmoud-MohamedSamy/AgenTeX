const A=S('Mahmoud TAVI');const H={'x-app-key':'salesiq'};const o={};
for(const p of ['/salesiq/me/access-scope','/salesiq/brands?limit=50','/salesiq/departments?limit=100','/salesiq/operators?limit=100','/salesiq/channels?limit=50','/salesiq/departments/available']){const r=await A('GET',p,undefined,H);o[p]=r.s+' '+r.t.slice(0,700)}
return o;
