const P = rd('prod/tasks-fields.json'); const S = await stgFields(); const byS = {}; S.forEach(f => byS[f.id] = f.apiName); const byP = {}; P.forEach(f => byP[f.id] = f.apiName);
const strip = o => { const x = JSON.parse(JSON.stringify(o)); (x.branches || []).forEach(b => delete b.id); for (const k of ['id', 'moduleId', 'layoutId', 'createdAt', 'createdBy', 'createdByName', 'lastModifiedAt', 'lastModifiedBy', 'lastModifiedByName', 'lastModifiedName', 'rowVersion', 'condition']) delete x[k]; return JSON.stringify(x); };
const out = [];
for (const kind of ['layout-rules', 'validation-rules']) {
  const st = arr((await api('GET', `/modules/${TASKS}/${kind}`)).j); fs.writeFileSync(RUN + `/staging/after-${kind}.json`, JSON.stringify(st));
  for (const p of rd(`prod/tasks-${kind}.json`)) { const s = st.find(x => x.name === p.name);
    out.push(`${kind} "${p.name}": ${s ? (strip(s) === strip(p) ? 'same as prod' : 'DIFF') : 'MISSING'}${s ? ', status ' + s.status + ', layout ' + (s.layoutId === STD ? 'Standard' : s.layoutId) + ', error ' + s.definitionError : ''}`);
    if (s && strip(s) !== strip(p)) out.push('   prod ' + strip(p).slice(0, 300) + '\n   stg  ' + strip(s).slice(0, 300)); }
}
const dm = arr((await api('GET', `/modules/${TASKS}/dependency-maps`)).j); fs.writeFileSync(RUN + '/staging/after-dependency-maps.json', JSON.stringify(dm));
for (const p of rd('prod/tasks-dependency-maps.json')) { const s = dm.find(x => byS[x.controllingFieldId] === byP[p.controllingFieldId] && byS[x.dependentFieldId] === byP[p.dependentFieldId]);
  out.push(`dependency map ${byP[p.controllingFieldId]} → ${byP[p.dependentFieldId]}: ${s ? (JSON.stringify(s.valueMap) === JSON.stringify(p.valueMap) ? 'value map same as prod (' + Object.keys(p.valueMap).length + ' parents)' : 'DIFF') : 'MISSING'}`); }
return out;
