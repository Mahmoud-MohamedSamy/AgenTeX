const O=S('ndc-staging-owner');const id='e74f2abb-e28d-400e-908c-f2c54862e389';
const base=JSON.parse(fs.readFileSync(RUN+'/out/stg-hc-baseline.json','utf8')).data;
const cur=(await O('GET',`/help-centers/${id}`)).j.data;
const r=await O('PUT',`/help-centers/${id}`,{access:{...cur.access,ticket_suggestions:base.access.ticket_suggestions,mode:base.access.mode},row_version:cur.row_version});
const now=(await O('GET',`/help-centers/${id}`)).j.data;
const diff=Object.keys(base.access).filter(k=>JSON.stringify(base.access[k])!==JSON.stringify(now.access[k]));
if(!diff.length)ledger('NDC-Staging HC e74f2abb: access restored to baseline (ticket_suggestions=false, mode=sign_in_to_submit).');
return {put:r.s,accessDiffVsBaseline:diff,mode:now.access.mode,ts:now.access.ticket_suggestions};
