const s=S('ndc-staging-owner'),p=P('owner');const o={};
for(const path of ['/ai/settings','/ai/config','/ai/status','/tenant/ai','/ai/credits','/salesiq/ai/settings','/salesiq/ai-agents','/ai/agents']){const a=await s('GET',path),b=await p('GET',path);o[path]=a.s+' / live '+b.s+' '+(a.s===200?a.t.slice(0,250):'')}
return o;
