const s=S('ndc-staging-owner'),p=P('owner');const a=(await s('GET','/ai/policy')).j?.data;const b=(await p('GET','/ai/policy')).j?.data;save('g-stg-ai-policy-baseline-9dec.json',a);
const sm=d=>JSON.stringify({defaults:d?.descriptor?.defaults,features:d?.descriptor?.features&&Object.fromEntries(Object.entries(d.descriptor.features).map(([k,v])=>[k,v?.enabled]))});
return {stgVersion:a?.version,stg:sm(a),live:sm(b),keys:Object.keys(a?.descriptor||{})};
