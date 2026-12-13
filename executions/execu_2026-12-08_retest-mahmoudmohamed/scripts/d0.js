const O=S('ndc-staging-owner');const o={};
const hcs=await O('GET','/help-centers');o.hcs=hcs.s+' '+JSON.stringify(arr(hcs.j?.data).map(h=>[h.id,h.name,h.is_default??h.default]));
const hc=arr(hcs.j?.data)[0]||hcs.j?.data;const id=hc?.id||'e74f2abb-e28d-400e-908c-f2c54862e389';o.hc=id;
const full=await O('GET',`/help-centers/${id}`);save('stg-hc-baseline.json',full.j);
const keys=[];const walk=(x,p)=>{if(x&&typeof x==='object')for(const k in x){const q=p?p+'.'+k:k;if(/suggest|guest|captcha|turnstile|ai|assistant|notice|known|guided|registration|signed|limit|screenshot/i.test(k))keys.push(q+'='+JSON.stringify(x[k]).slice(0,80));walk(x[k],q)}};walk(full.j?.data,'');o.hcKeys=keys.slice(0,80);
for(const r of ['assistant','known-issues','known-issues/workspaces','widgets']){const x=await O('GET',`/help-centers/${id}/${r}`);o[r]=x.s+' '+x.t.slice(0,700)}
const g=await O('GET','/desk/help-center/guided/trees');o.trees=g.s+' '+g.t.slice(0,400);
return o;
