const lead = fs.readFileSync(RUN + '/out/lead.txt', 'utf8').trim();
const all = arr((await api('GET', '/audit/recycle-bin/items?app_key=crm&limit=100')).j);
const hit = all.filter(x => x.record_id === lead || /NDC-TASKS/.test(x.record_label || ''));
const out = ['bin hits ' + hit.map(x => x.record_label + ' ' + x.module_label).join(' | ')];
if (hit.length) { const p = await api('POST', '/audit/recycle-bin/delete', { ids: hit.map(x => x.id) }); out.push('purge ' + p.s); ledger('purged ' + hit.map(x => x.record_label).join(', ') + ' → ' + p.s); }
out.push('left ' + arr((await api('GET', '/audit/recycle-bin/items?app_key=crm&limit=100')).j).filter(x => x.record_id === lead || /NDC-TASKS/.test(x.record_label || '')).length);
return out;
