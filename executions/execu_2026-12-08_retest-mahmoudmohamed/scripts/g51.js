const s=S('ndc-staging-owner');const o={};await sleep(90000);const D='1c06bdfa-f06a-46f1-9d97-41c2cfa3467b';const SH='e74f2abb-e28d-400e-908c-f2c54862e389';
o.rt=(await s('GET','/agents/runtime-status')).j?.data?.deployed_agents;o.botAgent=(await s('GET','/salesiq/zobots/973f5d41-3175-5c1f-b5ed-fc888a60a430')).j.data.draft_definition.nodes.find(n=>n.type==='ai_agent').data.agent_id;
const su=await s('POST',`/help-centers/${SH}/assistant/setup`,{department_id:D});o.setupRows=su.j?.data?.rows?.map(x=>x.key+':'+(x.ok?'ok':x.reason));return o;
