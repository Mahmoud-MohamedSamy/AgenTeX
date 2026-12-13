eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const IF=RUN+'/out/t16o-ids.json';const X=JSON.parse(fs.readFileSync(IF,'utf8'));const o={};
const B=JSON.parse(fs.readFileSync(RUN+'/out/t16-ai-policy-baseline.json','utf8'));const p=(await O('GET','/ai/policy')).j.data;
ledger('T16 AI: WT /ai/policy features.agents false → true (v'+B.version+' → v'+p.version+'; PUT answered 503 AI_POLICY_STORE_UNAVAILABLE but saved) — REVERT from out/t16-ai-policy-baseline.json');
o.before=(await O('GET',`/help-centers/${HCW}/assistant`)).j.data.rows.map(r=>r.key+':'+(r.ok?'ok':r.reason));
o.agents=(await O('GET',`/help-centers/${HCW}/assistant`)).j.data.agents;
const r=await O('POST',`/help-centers/${HCW}/assistant/setup`,{department_id:TECH,agent_id:X.agent});o.setup=r.s+' '+r.t.slice(0,900);
if(r.s<300)ledger('T16 AI: HC "Set up for me" for Tech with agent '+X.agent+' (creates web bot + syncs Desk articles) — DELETE bot + unsync');
await sleep(5000);o.after=(await O('GET',`/help-centers/${HCW}/assistant`)).j.data.rows.map(r=>r.key+':'+(r.ok?'ok':r.reason));
return o;
