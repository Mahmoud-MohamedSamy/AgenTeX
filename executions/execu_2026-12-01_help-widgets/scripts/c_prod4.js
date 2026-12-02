const O=P('owner');const o={};
for(const [n,id] of [['Private',PRIV],['Inactive',INA]]){const a=await O('PUT',`/desk/departments/${id}/agents`,{agent_user_ids:[]});const r=await O('DELETE',`/desk/departments/${id}`);o['dept_'+n]='agents '+a.s+' / delete '+r.s+' '+(r.s>=300?r.t.slice(0,250):'')}
ledger('CLEANUP PROD step 4: '+JSON.stringify(o));return o;
