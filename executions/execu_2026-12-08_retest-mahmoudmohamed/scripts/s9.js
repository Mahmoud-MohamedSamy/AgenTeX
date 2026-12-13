const O=S('ndc-staging-owner');const id='e74f2abb-e28d-400e-908c-f2c54862e389';
const r=await O('GET',`/help-centers/${id}/accounts?limit=100`);const l=arr(r.j?.data);
fs.appendFileSync(RUN+'/out/results.jsonl','');
return {raw:r.t.slice(0,600),s:r.s,n:l.length,keys:Object.keys(l[0]||{}).join(' '),rows:l.map(a=>[a.display_name||a.name,(a.email||'').replace(/^[^@]{0,3}[^@]*@/,'***@'),a.status,a.namespace||a.identity_namespace||null]).slice(0,40)};
