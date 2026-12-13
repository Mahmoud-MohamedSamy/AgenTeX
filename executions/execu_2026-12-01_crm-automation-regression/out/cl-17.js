const L = '841043e1-c078-41f9-8d6e-dfd61bee45c3', LOR = '912edf70-d2f3-4dc8-b304-c101f1fe46fa'; const o = { soak: [], onLOR: [] };
for (let p = 1; p <= 6; p++) { const it = arr((await api('GET', `/modules/${L}/records?page=${p}&per_page=200`)).j?.data); if (!it.length) break;
  for (const x of it) { const f = flat(x.data); const n = f.first_name || ''; if (/SOAK/.test(JSON.stringify(f))) o.soak.push(x.id.slice(0, 8) + ' ' + n + ' layout ' + (x.created_with_layout_id === LOR ? 'OR' : String(x.created_with_layout_id).slice(0, 8))); if (x.created_with_layout_id === LOR) o.onLOR.push(x.id.slice(0, 8) + ' ' + n); }
  if ((it[it.length - 1].created_at || '') < '2026-12-01') break; }
const ex = arr((await api('GET', '/workflow/executions?take=50')).j?.data).filter(x => x.ruleId === 'ead778b2-3e8e-496a-91eb-8ef605f3d9f9').map(x => String(x.recordId).slice(0, 8)); o.soakExecRecords = [...new Set(ex)];
for (const id of o.soakExecRecords.slice(0, 3)) { const r = (await api('GET', `/modules/${L}/records/${id}`)); o['rec ' + id] = r.s; }
return o;
