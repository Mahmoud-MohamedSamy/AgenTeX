const s=S('ndc-staging-owner');const o={};const st=r=>r.s+' '+r.t.slice(0,300);const W='/salesiq/desk-integration/kb-sync';
const g=await s('GET',W);o.settings=st(g);save('g-stg-kbsync-baseline-9dec.json',g.j?.data);
const c=await s('GET',W+'/categories');o.cats=c.s+' '+JSON.stringify(arr(c.j?.data?.categories||c.j?.data).filter(x=>/QA RT/.test(JSON.stringify(x)))).slice(0,300);
return o;
