eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const H={'x-app-key':'salesiq'};const o={};
for(const p of ['/salesiq/ai-agents','/salesiq/agents','/salesiq/ai/settings','/salesiq/ai','/salesiq/ai/status','/salesiq/bots','/salesiq/ai-agents/runtime','/ai/settings','/ai/status','/ai/credits','/billing/ai']){const r=await O('GET',p,undefined,H);o[p]=r.s+' '+r.t.slice(0,260)}
return o;
