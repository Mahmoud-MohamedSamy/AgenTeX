const s=S('ndc-staging-owner');const o={};const B='973f5d41-3175-5c1f-b5ed-fc888a60a430';
let r=await s('DELETE','/salesiq/zobots/'+B);o.del=r.s+' '+(r.s>=300?r.t.slice(0,200):'');ledger(`STG: QA bot ${B} deleted (stuck unpublished) → ${r.s}`);
const su=await s('POST','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/assistant/setup',{department_id:'1c06bdfa-f06a-46f1-9d97-41c2cfa3467b'});o.setup=su.s+' '+JSON.stringify(su.j?.data?.rows?.map(x=>x.key+':'+(x.ok?'ok':x.reason))||su.t.slice(0,200));
const bots=arr((await s('GET','/salesiq/zobots')).j?.data).filter(x=>/QA RT/.test(x.name));o.bots=[];for(const b of bots){const d=(await s('GET','/salesiq/zobots/'+b.id)).j.data;o.bots.push(b.id+' '+d.status+' en='+d.enabled+' agent='+d.draft_definition.nodes.find(n=>n.type==='ai_agent')?.data?.agent_id);ledger(`STG: setup re-created QA bot ${b.id} — DELETE at cleanup`)}
return o;
