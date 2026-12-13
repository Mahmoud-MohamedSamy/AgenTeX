const s=S('ndc-staging-owner');const o={};const st=r=>r.s+' '+(r.s>=300?r.t.slice(0,300):'');const D='1c06bdfa-f06a-46f1-9d97-41c2cfa3467b';const SH='e74f2abb-e28d-400e-908c-f2c54862e389';
const stt=JSON.parse(fs.readFileSync(path.join(RUN,'out/stg-3191-state.json'),'utf8'));o.state=Object.keys(stt);
const cats=arr((await s('GET','/desk/kb/categories')).j?.data?.categories);const c=cats.find(x=>/QA RT 3191/.test(x.name));o.cat=JSON.stringify(c).slice(0,300);
const pol=(await s('GET','/ai/policy')).j.data;const desc=JSON.parse(JSON.stringify(pol.descriptor));desc.features.agents={...(desc.features.agents||{}),enabled:true};
const u=await s('PUT','/ai/policy',{descriptor:desc,version:pol.version});o.policy=st(u);const p2=(await s('GET','/ai/policy')).j.data;o.agentsOn=p2.descriptor.features.agents?.enabled;if(o.agentsOn)ledger(`STG: AI policy features.agents false→true (v${pol.version}→v${p2.version}) — RESTORE from out/g-stg-ai-policy-baseline-9dec.json`);
const su=await s('POST',`/help-centers/${SH}/assistant/setup`,{department_id:D});o.setupRows=su.j?.data?.rows?.map(x=>x.key+':'+(x.ok?'ok':x.reason));
return o;
