const s=S('ndc-staging-owner');const o={};const st=r=>r.s+' '+(r.s>=300?r.t.slice(0,300):'');const aid='c4ff96d4-bc45-5f60-8666-8952b10d9bd5',bot='973f5d41-3175-5c1f-b5ed-fc888a60a430';
const b=(await s('GET','/salesiq/zobots/'+bot)).j.data;const dd=JSON.parse(JSON.stringify(b.draft_definition));dd.nodes.find(n=>n.type==='ai_agent').data.agent_id=aid;
const bu=await s('PUT','/salesiq/zobots/'+bot,{name:b.name,description:b.description,channel_key:b.channel_key,draft_definition:dd,draft_version:b.draft_version,config:b.config});o.botSave=st(bu);
const pb=await s('POST',`/salesiq/zobots/${bot}/publish`,{});o.publish=st(pb);o.botAgent=(await s('GET','/salesiq/zobots/'+bot)).j.data.draft_definition.nodes.find(n=>n.type==='ai_agent').data.agent_id;
const su=await s('POST','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/assistant/setup',{department_id:'1c06bdfa-f06a-46f1-9d97-41c2cfa3467b'});o.setupRows=su.j?.data?.rows?.map(x=>x.key+':'+(x.ok?'ok':x.reason));o.setupAgents=su.j?.data?.agents?.map(x=>x.name+' dep='+x.deployed+' reads='+x.reads_desk_articles);
return o;
