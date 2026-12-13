const mods=L((await api('crm','GET','/modules')).j?.data);const T=mods.find(m=>m.moduleKey==='tasks');const res={tasks:T.id};
const fl=L((await api('crm','GET',`/modules/${T.id}/fields`)).j?.data);
for(const n of ['related_to','agency'])
{const f=fl.find(x=>x.fieldName===n);res[n]=f?{id:f.id,dt:f.datatypeKey,opts:JSON.stringify(f.datatypeOptions).slice(0,900),config:JSON.stringify(f.config).slice(0,400)}:'missing';}
const lays=L((await api('crm','GET',`/modules/${T.id}/layouts`)).j?.data);res.layouts=lays.map(l=>l.id+' '+l.name+(l.isDefault?' (default)':''));
return res;
