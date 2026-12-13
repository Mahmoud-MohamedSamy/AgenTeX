eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const out=[];
for(let i=0;i<3;i++){const p=(await O('GET','/ai/policy')).j.data;if(p.descriptor.features.agents?.enabled){out.push('already on v'+p.version);break}
 const d=JSON.parse(JSON.stringify(p.descriptor));d.features.agents={...(d.features.agents||{}),enabled:true};const r=await O('PUT','/ai/policy',{expected_version:p.version,descriptor:d});out.push(new Date().toISOString().slice(11,19)+' '+r.s+' '+(r.j?.error?.code||''));
 if(r.s<300){ledger('T16 AI: WT /ai/policy features.agents false → true — REVERT from out/t16-ai-policy-baseline.json');break}await sleep(30000)}
const h=(await O('GET','/ai/health')).t.slice(0,500);return {out,health:h};
