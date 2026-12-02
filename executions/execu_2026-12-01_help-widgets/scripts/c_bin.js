const WT=S('ndc-staging-owner');const r=await WT('GET','/audit/recycle-bin/items?limit=100');const items=arr(r.j?.data);
const mine=items.filter(x=>/QA HW JWT|qa\.jwt\.|QA HW Perm Test|QA PERM/i.test(JSON.stringify(x)));const d=mine.length?await WT('POST','/audit/recycle-bin/delete',{ids:mine.map(x=>x.id)}):{s:'-'};
const o={found:mine.map(x=>(x.display_name||x.name||x.title||x.record_name||'?')),purge:d.s};ledger('CLEANUP PERM/JWT bin: '+JSON.stringify(o));return o;
