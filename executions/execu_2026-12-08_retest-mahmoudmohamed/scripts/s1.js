const O=S('ndc-staging-owner');const id='e74f2abb-e28d-400e-908c-f2c54862e389';const o={};
const cur=(await O('GET',`/help-centers/${id}`)).j.data;
const r=await O('PUT',`/help-centers/${id}`,{access:{...cur.access,ticket_suggestions:true},row_version:cur.row_version});
o.put=r.s+' '+(r.s>=300?r.t.slice(0,500):'');
const after=(await O('GET',`/help-centers/${id}`)).j.data;o.after={ts:after.access.ticket_suggestions,rv:after.row_version,mode:after.access.mode,guided:after.access.guided_help};
if(after.access.ticket_suggestions===true)ledger('NDC-Staging HC e74f2abb: access.ticket_suggestions false -> true (3189). Restore to false.');
return o;
