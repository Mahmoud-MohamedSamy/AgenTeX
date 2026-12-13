const s=S('ndc-staging-owner');const o={};const st=r=>r.s+' '+(r.s>=300?r.t.slice(0,400):'');const SH='e74f2abb-e28d-400e-908c-f2c54862e389',D='1c06bdfa-f06a-46f1-9d97-41c2cfa3467b';
const h=(await s('GET',`/help-centers/${SH}`)).j.data;o.before={guided:h.access.guided_help,ai_step:h.access.ai_step,ai_dept:h.access.ai_department_id,rv:h.row_version};
o.botAgent=(await s('GET','/salesiq/zobots/973f5d41-3175-5c1f-b5ed-fc888a60a430')).j.data.draft_definition.nodes.find(n=>n.type==='ai_agent').data.agent_id;
const acc={...h.access,guided_help:true,ai_step:true,ai_department_id:D};
let r=await s('PUT',`/help-centers/${SH}`,{access:acc,row_version:h.row_version});o.put=st(r);

const h2=(await s('GET',`/help-centers/${SH}`)).j.data;o.after={guided:h2.access.guided_help,ai_step:h2.access.ai_step,ai_dept:h2.access.ai_department_id,rv:h2.row_version};
if(h2.access.guided_help)ledger(`STG: HC ${SH} access guided_help false→true, ai_department_id null→QA RT 3191 — RESTORE from out/g-stg-hc-baseline-9dec.json`);
return o;
