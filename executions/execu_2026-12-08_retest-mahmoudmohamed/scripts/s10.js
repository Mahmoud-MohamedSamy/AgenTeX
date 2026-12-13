const O=S('ndc-staging-owner');const id='e74f2abb-e28d-400e-908c-f2c54862e389';
const cur=(await O('GET',`/help-centers/${id}`)).j.data;
const r=await O('PUT',`/help-centers/${id}`,{access:{...cur.access,mode:'open'},row_version:cur.row_version});
const a=(await O('GET',`/help-centers/${id}`)).j.data.access;if(a.mode==='open')ledger('NDC-Staging HC e74f2abb: access.mode sign_in_to_submit -> open (3189 guest form). Restore to sign_in_to_submit.');
return {put:r.s,mode:a.mode,ts:a.ticket_suggestions};
