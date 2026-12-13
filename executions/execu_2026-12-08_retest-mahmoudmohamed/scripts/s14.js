const O=S('ndc-staging-owner');const id='e74f2abb-e28d-400e-908c-f2c54862e389';const mode=process.env.MODE;
const cur=(await O('GET',`/help-centers/${id}`)).j.data;const r=await O('PUT',`/help-centers/${id}`,{access:{...cur.access,mode},row_version:cur.row_version});
const now=(await O('GET',`/help-centers/${id}`)).j.data.access;ledger(`NDC-Staging HC e74f2abb: access.mode -> ${now.mode} (3189-01 UI off check)`);return {put:r.s,mode:now.mode,ts:now.ticket_suggestions};
