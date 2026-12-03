const WT=S('ndc-staging-owner');const H='e74f2abb-e28d-400e-908c-f2c54862e389';const o={del:[]};
const all=(await WT('GET',`/help-centers/${H}/accounts?limit=100`)).j?.data?.accounts||[];const qa=all.filter(a=>/^qa\.(hw|wt)\.[a-z0-9.]+@example\.com$/i.test(a.email||'')&&(a.created_at||'').startsWith('2026-12-0'));
for(const a of qa){const r=await WT('DELETE',`/help-centers/${H}/accounts/${a.id}`);o.del.push(a.email+':'+r.s)}
const left=((await WT('GET',`/help-centers/${H}/accounts?limit=100`)).j?.data?.accounts||[]);o.left=left.map(a=>a.email.replace(/^(.{3}).*@/,'$1…@')+' '+a.origin);
const bin=arr((await WT('GET','/audit/recycle-bin/items?limit=100')).j?.data).filter(x=>/qa\.hw\.|qa\.wt\.|QA HW User 1|QA HW Case5/i.test(x.record_label||'')&&x.deleted_at>='2026-12-02');o.bin=bin.map(x=>x.module_key+':'+x.record_label);
ledger('CLEANUP HC accounts (WT staging): '+JSON.stringify(o.del));return o;
