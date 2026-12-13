eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const IF=RUN+'/out/t16o-ids.json';const X=JSON.parse(fs.readFileSync(IF,'utf8'));const sx=()=>fs.writeFileSync(IF,JSON.stringify(X,null,1));const LT=m=>ledger('T16 AI: '+m);
// 1. company AI agents on
const p=(await O('GET','/ai/policy')).j.data;if(!fs.existsSync(RUN+'/out/t16-ai-policy-baseline.json'))fs.writeFileSync(RUN+'/out/t16-ai-policy-baseline.json',JSON.stringify(p,null,1));
if(!p.descriptor.features.agents?.enabled){const d=JSON.parse(JSON.stringify(p.descriptor));d.features.agents={...(d.features.agents||{}),enabled:true};const r=await O('PUT','/ai/policy',{expected_version:p.version,descriptor:d});o.policy=r.s+' '+(r.s>=300?r.t.slice(0,300):'');if(r.s<300)LT('WT /ai/policy features.agents false → true — REVERT from out/t16-ai-policy-baseline.json')}
// 2. agent
if(!X.agent){const r=await O('POST','/agents',{name:'QA HWA T16 Agent',description:'QA HWA test agent for Help widget T-16, delete after test'});o.create=r.s+' '+r.t.slice(0,400);const id=r.j?.data?.id;if(id){X.agent=id;sx();LT('agent "QA HWA T16 Agent" '+id+' — DELETE')}}
if(X.agent){const a=(await O('GET','/agents/'+X.agent)).j.data;const def={...a.draft_definition,instructions:'You answer Wonder Travel customers in the help widget using the published Desk help articles. Be brief.',description:'QA HWA test agent for Help widget T-16',tool_keys:['kb_search'],use_desk_articles:true};
 const r=await O('PUT','/agents/'+X.agent+'/draft',{definition:def});o.draft=r.s+' '+(r.s>=300?r.t.slice(0,500):'');
 if(r.s<300){const dp=await O('POST','/agents/'+X.agent+'/deploy',{});o.deploy=dp.s+' '+(dp.s>=300?dp.t.slice(0,400):'')}
 const a2=(await O('GET','/agents/'+X.agent)).j.data;o.agent={status:a2.status,kind:a2.kind,ver:a2.deployed_version_no,uda:a2.draft_definition?.use_desk_articles}}
o.runtime=(await O('GET','/agents/runtime-status')).j?.data?.issues;
return o;
