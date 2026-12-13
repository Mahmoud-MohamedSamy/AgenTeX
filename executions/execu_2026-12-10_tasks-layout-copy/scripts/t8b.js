const R = []; const rec = (id, v, n) => { R.push(`${id} ${v}: ${n}`); result(id, v, n); };
const u = as('mahmoud.mahamed1515');
const all = arr((await api('GET', '/audit/recycle-bin/items?app_key=crm&limit=100')).j); const it = all.find(x => /QA NDC-TASKS P7 bin test/.test(x.record_label || ''));
R.push('owner sees bin items ' + all.length + ', ours ' + (it ? it.id + ' deleted by ' + it.deleted_by_label : 'no'));
for (const p of ['/audit/recycle-bin/items?limit=100', '/audit/recycle-bin/items?app_key=crm&limit=100&scope=all']) { const r = await u('GET', p); R.push('Manager GET ' + p + ' → ' + r.s + ' items ' + arr(r.j).length); }
if (it) { const p = await u('POST', '/audit/recycle-bin/delete', { ids: [it.id] }); ledger(`Manager tried purging own QA task bin item ${it.id} → ${p.s}`);
  rec('P7-bin-purge', p.s < 300 ? 'CONFIRMED' : 'BLOCKED', `Manager permanently deletes a bin item → ${p.s} ${p.s >= 300 ? msg(p) : ''}`);
  const left = arr((await api('GET', '/audit/recycle-bin/items?app_key=crm&limit=100')).j).find(x => x.id === it.id); R.push('item still in bin: ' + !!left); }
return R;
