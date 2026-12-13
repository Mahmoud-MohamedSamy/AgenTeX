const P = rd('prod/tasks-fields.json'); const S = await stgFields(); const sm = {}; S.forEach(f => sm[f.apiName] = f);
const norm = c => { const x = { ...(c || {}) }; delete x.requiredPerLayout; delete x.uniquePeerModuleIds; return JSON.stringify(x, Object.keys(x).sort()); };
const out = [];
for (const f of P) { const s = sm[f.apiName]; const d = [];
  if (JSON.stringify(f.labels) !== JSON.stringify(s.labels)) d.push('labels');
  if (norm(f.config) !== norm(s.config)) d.push('config');
  if (JSON.stringify(f.datatypeOptions || {}) !== JSON.stringify(s.datatypeOptions || {})) d.push('opts');
  if (d.length) out.push(f.apiName + ': ' + d.join(','));
}
return out;
