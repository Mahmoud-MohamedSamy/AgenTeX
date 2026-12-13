const HCS='e74f2abb-e28d-400e-908c-f2c54862e389';const o={};
for(const [n,api,hc] of [['stg',S('ndc-staging-owner'),HCS],['live',P('owner'),HC]]){const r=await api('GET',`/help-centers/${hc}/assistant`);o[n]={s:r.s,rows:r.j?.data?.rows?.map(x=>x.key+':'+(x.ok?'ok':'FAIL '+(x.reason||''))),keys:Object.keys(r.j?.data||{}).join(',')};
 const a=await api('GET',`/help-centers/${hc}`);const d=a.j?.data||{};o[n].access=d.access?Object.fromEntries(Object.entries(d.access).filter(([k])=>/guest|ai|captcha|chat|assistant|guided/i.test(k))):null;o[n].hcKeys=Object.keys(d).filter(k=>/ai|assist|guided|chat|guest/i.test(k)).join(',')}
return o;
