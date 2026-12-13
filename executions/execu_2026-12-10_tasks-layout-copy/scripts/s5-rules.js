const P = rd('prod/tasks-fields.json'); const S = await stgFields(); const sf = {}; S.forEach(f => sf[f.apiName] = f.id);
const fmap = {}; P.forEach(f => fmap[f.id] = sf[f.apiName]);
const META = ['id', 'moduleId', 'createdAt', 'createdBy', 'createdByName', 'lastModifiedAt', 'lastModifiedBy', 'lastModifiedByName', 'lastModifiedName', 'rowVersion', 'definitionError', 'warnings', 'staleTargets'];
const clean = o => { const x = JSON.parse(JSON.stringify(o)); META.forEach(k => delete x[k]); (x.branches || []).forEach(b => delete b.id); return x; };
const out = [];
const go = async (kind, list, prep) => {
  const have = arr((await api('GET', `/modules/${TASKS}/${kind}`)).j);
  for (const o of list) {
    const body = prep(clean(o)); const name = body.name || (o.controllingFieldId + '>' + o.dependentFieldId);
    if (have.find(h => (h.name && h.name === body.name) || (h.controllingFieldId && h.controllingFieldId === body.controllingFieldId && h.dependentFieldId === body.dependentFieldId))) { out.push(`${kind} exists: ${name}`); continue; }
    const r = await api('POST', `/modules/${TASKS}/${kind}`, body);
    ledger(`created ${kind} "${name}" → ${r.s}`); out.push(`${kind} ${r.s} ${name} ${r.s >= 300 ? r.t.slice(0, 500) : ''}`);
  }
};
await go('dependency-maps', rd('prod/tasks-dependency-maps.json'), b => ({ ...b, controllingFieldId: fmap[b.controllingFieldId], dependentFieldId: fmap[b.dependentFieldId] }));
await go('layout-rules', rd('prod/tasks-layout-rules.json'), b => ({ ...b, layoutId: STD }));
await go('validation-rules', rd('prod/tasks-validation-rules.json'), b => b);
return out;
