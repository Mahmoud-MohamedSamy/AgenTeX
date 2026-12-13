const p=P('owner'),s=S('ndc-staging-owner');const o={};const st=r=>r.s+' '+(r.s>=300?r.t.slice(0,400):'');
const def={...(await p('GET','/agents/83b070a3-262d-54fa-b1f9-5c67e345fe67')).j.data.draft_definition};def.role='QA RT Help AI assistant';def.description='QA RT r30 test agent — delete after';
def.instructions=def.instructions.replace(/Tavi's support assistant/g,'the QA RT test support assistant');
let c=await s('POST','/agents',{name:'QA RT Help AI assistant',kind:'customer',description:def.description,role:def.role,draft_definition:def});o.create=st(c);const id=c.j?.data?.id;
if(!id){c=await s('POST','/agents',{name:'QA RT Help AI assistant',kind:'customer',...def});o.create2=st(c)}
const aid=id||c.j?.data?.id;o.aid=aid;
if(aid){ledger(`STG: AI agent "QA RT Help AI assistant" ${aid} — DELETE`);const d=(await s('GET','/agents/'+aid)).j.data;o.kind=d.kind;o.reads=d.draft_definition?.use_desk_articles;o.tools=d.draft_definition?.tool_keys;
 if(!d.draft_definition?.use_desk_articles){const u=await s('PUT',`/agents/${aid}/draft`,def);o.draft=st(u)}
 const dp=await s('POST',`/agents/${aid}/deploy`,{});o.deploy=st(dp);o.status=(await s('GET','/agents/'+aid)).j.data.status}
const stt=JSON.parse(fs.readFileSync(path.join(RUN,'out/stg-3191-state.json'),'utf8'));stt.aid=aid;stt.bot='973f5d41-3175-5c1f-b5ed-fc888a60a430';save('stg-3191-state.json',stt);return o;
