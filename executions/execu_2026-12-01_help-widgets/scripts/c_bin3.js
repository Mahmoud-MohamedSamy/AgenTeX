const WT=S('ndc-staging-owner');const items=arr((await WT('GET','/audit/recycle-bin/items?limit=100')).j?.data);const me=(await WT('GET','/iam/me')).j?.data;
const since='2026-12-02T13:3';const mine=items.filter(x=>x.deleted_at>='2026-12-02T13:30'&&/qa\.jwt\.|QA JWT|QA HW JWT|QA PERM|QA HW Perm/i.test(x.record_label||''));
const d=mine.length?await WT('POST','/audit/recycle-bin/delete',{ids:mine.map(x=>x.id)}):{s:'-'};const o={purged:mine.map(x=>x.module_key+': '+x.record_label),s:d.s};ledger('CLEANUP bin 2: '+JSON.stringify(o));return o;
