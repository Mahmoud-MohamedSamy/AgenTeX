const s=S('ndc-staging-owner');const o={};const A='c4ff96d4-bc45-5f60-8666-8952b10d9bd5';
for(const body of [{department_id:'1c06bdfa-f06a-46f1-9d97-41c2cfa3467b',agent_id:A}]){const su=await s('POST','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/assistant/setup',body);o.setup=su.s+' '+(su.s<300?JSON.stringify(su.j?.data?.rows?.map(x=>x.key+':'+(x.ok?'ok':x.reason))):su.t.slice(0,300))}
const d=(await s('GET','/salesiq/zobots/973f5d41-3175-5c1f-b5ed-fc888a60a430'));o.bot=d.s+' '+(d.j?.data?JSON.stringify({st:d.j.data.status,en:d.j.data.enabled,ag:d.j.data.draft_definition.nodes.find(n=>n.type==='ai_agent')?.data?.agent_id}):d.t.slice(0,150));
ledger('STG: setup with agent_id → '+o.setup.slice(0,60));return o;
