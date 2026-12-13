const s=S('ndc-staging-owner');const o={};const st=r=>r.s+' '+r.t.slice(0,300);const W='/salesiq/desk-integration/kb-sync';
ledger('STG: kb-sync was switched ON by assistant/setup at 15:18:53 (enabled_at) — RESTORE enabled=false at cleanup (check with dev if it should stay)');
const r=await s('POST',W+'/run',{});o.run=st(r);await sleep(20000);
const a=await s('GET','/salesiq/articles?page=1&page_size=50&q=QA%20RT%203191');o.arts=a.s+' '+JSON.stringify(arr(a.j?.data?.items||a.j?.data).map(x=>({id:x.id,t:x.title,st:x.status,dep:x.department_id||x.desk_department_id}))).slice(0,500);
return o;
