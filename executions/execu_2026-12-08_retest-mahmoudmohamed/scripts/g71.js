const s=S('ndc-staging-owner');const o={};const B='973f5d41-3175-5c1f-b5ed-fc888a60a430';const b=(await s('GET','/salesiq/zobots/'+B)).j.data;b.draft_definition.nodes.find(n=>n.type==='ai_agent').data.agent_id='c4ff96d4-bc45-5f60-8666-8952b10d9bd5';
let r=await s('PUT','/salesiq/zobots/'+B,{name:b.name,description:'QA RT r30',channel_key:b.channel_key,draft_definition:b.draft_definition,draft_version:b.draft_version,config:b.config});o.save=r.s+' '+(r.s>=300?r.t.slice(0,300):'');
r=await s('PUT',`/salesiq/zobots/${B}/config`,{name:b.name,...b.config});o.cfg=r.s+' '+(r.s>=300?r.t.slice(0,300):'');
r=await s('POST',`/salesiq/zobots/${B}/publish`,{});o.pub=r.s+' '+(r.s>=300?r.t.slice(0,300):'');
const b2=(await s('GET','/salesiq/zobots/'+B)).j.data;o.after={status:b2.status,enabled:b2.enabled,unpub:b2.has_unpublished_changes};ledger('STG: QA bot restore attempt 2 → '+JSON.stringify(o.after));return o;
