const out = []; const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3';
const ids = [...new Set(fs.readFileSync(RUN + '/out/created.txt', 'utf8').split(/\s+/).filter(Boolean))];
// keep only those that still exist and are named QA NDC-TASKS
const live = []; for (const id of ids) { const r = await api('GET', `/modules/${TASKS}/records/${id}`); const nm = r.s === 200 ? (arr(r.j.data && r.j.data.data).find(f => f.field === 'name') || {}).value : null; if (nm && /^QA NDC-TASKS/.test(nm.value || '')) live.push(id); }
out.push('tasks to delete ' + live.length + ' of ' + ids.length);
if (live.length) { const d = await api('DELETE', `/modules/${TASKS}/records/bulk?ids=${live.join(',')}`); out.push('delete tasks ' + d.s); ledger('deleted QA tasks ' + live.join(',') + ' → ' + d.s); }
const lead = fs.readFileSync(RUN + '/out/lead.txt', 'utf8').trim(); const dl = await api('DELETE', `/modules/${LEADS}/records/bulk?ids=${lead}`); out.push('delete lead ' + dl.s); ledger('deleted QA lead ' + lead + ' → ' + dl.s);
await sleep(3000);
const bin = arr((await api('GET', '/audit/recycle-bin/items?app_key=crm&limit=100')).j).filter(x => /^QA NDC-TASKS/.test(x.record_label || '') && [...live, lead].includes(x.record_id));
out.push('bin matches ' + bin.length + ': ' + bin.map(x => x.record_label).join(' | '));
if (bin.length) { const p = await api('POST', '/audit/recycle-bin/delete', { ids: bin.map(x => x.id) }); out.push('purge ' + p.s); ledger('purged ' + bin.length + ' QA items from bin → ' + p.s); }
const left = arr((await api('GET', `/modules/${TASKS}/records?limit=100`)).j).filter(r => arr(r.data).some(f => f.field === 'name' && /^QA NDC-TASKS/.test((f.value || {}).value || ''))).length;
const bin2 = arr((await api('GET', '/audit/recycle-bin/items?app_key=crm&limit=100')).j).filter(x => /^QA NDC-TASKS/.test(x.record_label || '')).length;
out.push(`left: tasks ${left}, bin ${bin2}, field permissions ${arr((await api('GET', `/modules/${TASKS}/field-permissions`)).j).length}`);
out.push('rules active: ' + arr((await api('GET', `/modules/${TASKS}/layout-rules`)).j).map(x => x.status).join(',') + ' / ' + arr((await api('GET', `/modules/${TASKS}/validation-rules`)).j).map(x => x.status).join(','));
return out;
