const P = rd('prod/tasks-fields.json'); const S = await stgFields();
const res = [];
for (const k of ['active_statues', 'visit_area']) {
  const p = P.find(f => f.apiName === k), s = S.find(f => f.apiName === k);
  const body = { ...s, config: { ...s.config, ...p.config }, datatypeOptions: p.datatypeOptions }; delete body.id;
  const r = await api('PUT', `/modules/${TASKS}/fields/${s.id}`, body); ledger(`set ${k} pick list to prod values → ${r.s}`);
  res.push(k + ' ' + r.s + ' ' + (r.s >= 300 ? r.t.slice(0, 400) : ''));
}
const S2 = await stgFields();
for (const k of ['active_statues', 'visit_area']) { const p = P.find(f => f.apiName === k), s = S2.find(f => f.apiName === k); res.push(k + ' match ' + (JSON.stringify(p.config.allowed_values) === JSON.stringify(s.config.allowed_values))); }
return res;
