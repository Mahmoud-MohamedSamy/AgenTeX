const SH='e74f2abb-e28d-400e-908c-f2c54862e389';const s=S('ndc-staging-owner');const o={};
const d=await s('POST','/desk/departments',{name:'QA RT 3191 Help AI',visibility:'public',description:'QA RT r30 retest of guided help AI (NDC-3191..3193), delete after'});
o.dept=d.s+' '+(d.j?.data?.id||d.t.slice(0,200));const dept=d.j?.data?.id;if(!dept)return o;ledger(`STG: department "QA RT 3191 Help AI" ${dept} created — DELETE`);
const su=await s('POST',`/help-centers/${SH}/assistant/setup`,{department_id:dept});o.setup=su.s+' '+su.t.slice(0,600);ledger(`STG: HC ${SH} assistant/setup on dept ${dept} → ${su.s} (creates AI bot/agent/settings) — UNDO`);
const a=await s('GET',`/help-centers/${SH}/assistant`);o.rows=a.j?.data?.rows?.map(x=>x.key+':'+(x.ok?'ok':x.reason));
const cur=(await s('GET',`/help-centers/${SH}`)).j.data;o.accessNow={guided:cur.access.guided_help,ai_step:cur.access.ai_step,ai_dept:cur.access.ai_department_id};return o;
