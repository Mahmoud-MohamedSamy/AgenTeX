const out = {}; const r0 = await api('GET', `/audit/recycle-bin/items?app_key=crm&limit=100&deletion_group_id=6dd36a46-6cd5-4d6d-9d27-176e770b7822`);
const src = arr(r0.j?.data).find(x => x.module_key === 'qa_lf_src'); out.groupItems = arr(r0.j?.data).length;
// restore only the source record, then see if the linked records come back
for (const b of [{ ids: [src.id] }, { item_ids: [src.id] }]) { const r = await api('POST', '/audit/recycle-bin/restore', b); out['restore ' + Object.keys(b)[0]] = E(r).slice(0, 200); if (r.s < 300) break; }
await sleep(8000);
const left = arr((await api('GET', `/audit/recycle-bin/items?app_key=crm&limit=100&deletion_group_id=6dd36a46-6cd5-4d6d-9d27-176e770b7822`)).j?.data); out.leftInBin = left.length + ' ' + left.map(x => x.module_key).join(',');
const all = arr((await api('GET', `/modules/${ST.TGT}/records?limit=100`)).j?.data).map(x => flat(x.data)); out.targetsNow = all.length;
const i3 = all.find(x => x.name === 'QA LF I03 two agencies'); out.i03 = i3 ? 'back, lk_b=' + (i3.lk_b === ST.S2 ? 'S2' : i3.lk_b) + ' t_name=' + i3.t_name : 'not back';
return out;
