const mods = arr((await api('GET', '/modules')).j);
const t = mods.find(m => /^tasks$/i.test(m.apiName || m.moduleKey || ''));
log('tasks', t && t.id);
for (const k of ['', '/fields', '/layouts', '/layout-rules', '/validation-rules', '/dependency-maps', '/field-permissions']) {
  const r = await api('GET', `/modules/${t.id}${k}`); const n = Array.isArray(r.j && r.j.data) ? r.j.data.length : '-';
  log((k || '/module').padEnd(20), r.s, n); fs.writeFileSync(OUTD + '/tasks' + (k.replace('/', '-') || '-module') + '.json', r.t);
}
const lays = arr((await api('GET', `/modules/${t.id}/layouts`)).j);
for (const L of lays) { const r = await api('GET', `/modules/${t.id}/layouts/${L.id}`); log('layout', L.name, L.status, L.isDefault, r.s, r.t.length); fs.writeFileSync(OUTD + `/layout-${L.id}.json`, r.t); }
