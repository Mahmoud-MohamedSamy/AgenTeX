const p=P('owner');const mods=arr((await p('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
const flat=c=>Object.fromEntries(c.data.map(x=>[x.field,(x.value&&typeof x.value==='object'&&'value' in x.value)?x.value.value:x.value]));
const l=arr((await p('GET',`/modules/${T}/records?limit=20&q=${encodeURIComponent('QA RT context')}`)).j?.data).map(c=>({id:c.id,...flat(c)}));
const o={};const t=l[0];o.fields=Object.keys(t).filter(k=>/context|support|visit|report|contact|number/i.test(k)).map(k=>k+'='+String(typeof t[k]==='object'?JSON.stringify(t[k]):t[k]).slice(0,80));
const ac=await p('GET',`/help-centers/agent-context?contact_ids=${t.contact_id}`);o.agentContext=ac.s+' '+redact(ac.t).replace(/[\w.+-]+@[\w.-]+/g,'<email>').slice(0,1800);
return o;
