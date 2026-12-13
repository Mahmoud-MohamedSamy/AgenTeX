const SH='e74f2abb-e28d-400e-908c-f2c54862e389',D='1c06bdfa-f06a-46f1-9d97-41c2cfa3467b';const s=S('ndc-staging-owner');const o={};
const q=(await s('GET',`/desk/departments/${D}`)).j.data;const v=await s('PATCH',`/desk/departments/${D}`,{name:q.name,display_in_help_center:true,visibility:'public'});o.vis=v.s+' → '+(await s('GET',`/desk/departments/${D}`)).j.data.visibility;
const su=await s('POST',`/help-centers/${SH}/assistant/setup`,{department_id:D});o.setup=su.s+' '+su.t.slice(0,700);if(su.s<300)ledger(`STG: HC ${SH} assistant/setup on QA RT 3191 dept → ${su.s} — UNDO at cleanup`);
const a=await s('GET',`/help-centers/${SH}/assistant`);o.rows=a.j?.data?.rows?.map(x=>x.key+':'+(x.ok?'ok':x.reason+' fix='+x.fix));o.agents=a.j?.data?.agents?.map(x=>x.name+' deployed='+x.deployed+' reads='+x.reads_desk_articles);
const c=(await s('GET',`/help-centers/${SH}`)).j.data.access;o.access={guided:c.guided_help,ai_step:c.ai_step,ai_dept:c.ai_department_id};return o;
