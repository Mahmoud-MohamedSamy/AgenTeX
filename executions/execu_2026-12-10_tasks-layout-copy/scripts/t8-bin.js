const R = []; const rec = (id, v, n) => { R.push(`${id} ${v}: ${n}`); result(id, v, n); };
const u = as('mahmoud.mahamed1515');
const r1 = await u('POST', `/modules/${TASKS}/records`, { layout_id: STD, data: data({ ...base('P7 bin test'), country: 'Egypt', task_category: 'Visits', survey: 'Not selected' }) }); const id = keep(r1);
const del = await u('DELETE', `/modules/${TASKS}/records/bulk?ids=${id}`); R.push('Manager deletes own QA task → ' + del.s);
const bin = await u('GET', '/audit/recycle-bin/items?app_key=crm&limit=100'); const it = arr(bin.j).find(x => x.record_id === id);
R.push('Manager reads recycle bin → ' + bin.s + ', items visible ' + arr(bin.j).length + ', ours ' + !!it);
if (it) { const p = await u('POST', '/audit/recycle-bin/delete', { ids: [it.id] }); ledger(`Manager purged own QA task ${id} from bin → ${p.s}`);
  rec('P7-bin', p.s < 300 ? 'CONFIRMED' : 'NOT REPRODUCED', `Manager (non-admin) permanently deletes from recycle bin → ${p.s} ${p.s >= 300 ? msg(p) : ''}`); }
return R;
