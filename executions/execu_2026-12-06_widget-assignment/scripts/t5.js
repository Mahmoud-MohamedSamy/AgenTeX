eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const g=await guest();const fm=await V(g,'GET','forms/7aa56663-2961-418c-a2f4-ecd465490d5a');o.opts=(fm.j?.data?.fields||[]).filter(x=>x.options).map(x=>x.key+':'+JSON.stringify(x.options).slice(0,200));o.att=JSON.stringify(fm.j?.data?.attachments||fm.j?.data?.form?.attachments).slice(0,200);
const C2=(a,b)=>({conditions:[a,b],pattern:'1 AND 2'});const c=(f,op,v)=>({field_key:f,operator:op,value:v});
const mkK=async(k,name,crit,who)=>{if(!IDS[k]){const r=await mkDirect(name,crit,AG(U[who]));IDS[k]=r.id;saveIds();o[k]=r.s+' '+(r.e||'')}};
await mkK('R_DOM','QA HWA DOM to A3',C2(c('subject','starts_with','QA HWA DOM'),c('email','contains','@qa-hwa-dom.test')),'A3');
await mkK('R_CH','QA HWA CH web to A1',C2(c('subject','starts_with','QA HWA CH'),c('channel','equals','web')),'A1');
await mkK('R_CLS','QA HWA CLS problem to A3',C2(c('subject','starts_with','QA HWA CLS'),c('classification','equals','problem')),'A3');
await mkK('R_PRI','QA HWA PRI high to A1',C2(c('subject','starts_with','QA HWA PRI'),c('priority','equals','high')),'A1');
save('laneA-t5-opts.json',o);return o;
