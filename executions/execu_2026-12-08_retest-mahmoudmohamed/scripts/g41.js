const p=P('owner'),s=S('ndc-staging-owner');const o={};const st=r=>r.s+' '+(r.s>=300?r.t.slice(0,300):'');const aid='c4ff96d4-bc45-5f60-8666-8952b10d9bd5';
const def={...(await p('GET','/agents/83b070a3-262d-54fa-b1f9-5c67e345fe67')).j.data.draft_definition};def.role='QA RT Help AI assistant';def.description='QA RT r30 test agent — delete after';def.instructions=def.instructions.replace(/Tavi's support assistant/g,'the QA RT test support assistant');
const u=await s('PUT',`/agents/${aid}/draft`,{definition:def});o.draft=st(u);
const dp=await s('POST',`/agents/${aid}/deploy`,{});o.deploy=st(dp);const d=(await s('GET','/agents/'+aid)).j.data;o.status=d.status;o.reads=d.draft_definition?.use_desk_articles;o.tools=d.draft_definition?.tool_keys;
// attach to the QA bot and publish
const bot='973f5d41-3175-5c1f-b5ed-fc888a60a430';const b=(await s('GET','/salesiq/zobots/'+bot)).j.data;const dd=JSON.parse(JSON.stringify(b.draft_definition));dd.nodes.find(n=>n.type==='ai_agent').data.agent_id=aid;
let bu=await s('PUT','/salesiq/zobots/'+bot,{draft_definition:dd,draft_version:b.draft_version});o.botSave=st(bu);if(bu.s>=300){bu=await s('PATCH','/salesiq/zobots/'+bot,{draft_definition:dd,draft_version:b.draft_version});o.botSave2=st(bu)}
const pb=await s('POST',`/salesiq/zobots/${bot}/publish`,{});o.publish=st(pb);o.botAgent=(await s('GET','/salesiq/zobots/'+bot)).j.data.draft_definition.nodes.find(n=>n.type==='ai_agent').data.agent_id;
const a=await s('GET','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/assistant');o.rows=a.j?.data?.rows?.map(x=>x.key+':'+(x.ok?'ok':x.reason));
return o;
