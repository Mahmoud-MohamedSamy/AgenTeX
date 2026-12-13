const ONLY = process.env.ONLY ? Number(process.env.ONLY) : Infinity;
const P = rd('prod/tasks-fields.json'); let have = new Set((await stgFields()).map(f => f.apiName));
const miss = P.filter(f => !have.has(f.apiName)).sort((a, b) => a.fieldOrder - b.fieldOrder).slice(0, ONLY);
log('to create', miss.length);
for (let i = 0; i < miss.length; i += 10) {
  const batch = miss.slice(i, i + 10).map(f => { const config = { ...(f.config || {}) }; delete config.requiredPerLayout;
    return { fieldName: f.fieldName, apiName: f.apiName, labels: f.labels, datatypeKey: f.datatypeKey, required: !!f.required, unique: !!f.unique, uniquePeerModuleIds: [], datatypeOptions: f.datatypeOptions || {}, config, subFields: f.subFields || [] }; });
  const r = await api('POST', `/modules/${TASKS}/fields`, { fields: batch });
  log('batch', i, r.s, r.s >= 300 ? r.t.slice(0, 600) : '');
  ledger(`created Tasks fields ${batch.map(b => b.fieldName).join(', ')} → ${r.s}`);
  if (r.s >= 300) break;
}
const now = await stgFields(); const sm = {}; now.forEach(f => sm[f.apiName] = f);
const bad = P.filter(f => !sm[f.apiName] || sm[f.apiName].datatypeKey !== f.datatypeKey).map(f => f.apiName);
log('staging now', now.length, 'still missing/mismatched', bad.length, bad.slice(0, 12).join(','));
