const res = {};
for (const app of ['crm', 'desk']) {
  const h = { 'x-app-key': app };
  const mods = arr((await api('GET', '/modules?limit=200', undefined, h)).j?.data);
  const mname = id => (mods.find(m => m.id === id) || {}).key || (mods.find(m => m.id === id) || {}).apiName || id;
  const B = { modules: mods.map(m => ({ id: m.id, key: m.key || m.apiName, name: m.labels?.en || m.name })) };
  for (const ep of ['assignment-rules', 'review-processes', 'approval-processes', 'rules', 'actions']) {
    const r = await api('GET', `/workflow/${ep}?limit=200&app_key=${app}`, undefined, h); B[ep] = { s: r.s, items: arr(r.j?.data) };
  }
  B.blueprints = {};
  for (const m of mods) { const r = await api('GET', `/modules/${m.id}/blueprints`, undefined, h); const it = arr(r.j?.data); if (it.length) B.blueprints[m.key || m.id] = it; }
  fs.writeFileSync(RUN + `/out/baseline-${app}.json`, JSON.stringify(B, null, 1));
  const act = x => x.isActive ?? x.is_active ?? x.active ?? x.status;
  const nm = x => x.name || x.definition?.name;
  const mod = x => mname(x.moduleId || x.module_id || x.definition?.moduleKey);
  res[app] = { modules: mods.length };
  for (const ep of ['assignment-rules', 'review-processes', 'approval-processes', 'rules', 'actions']) res[app][ep] = { s: B[ep].s, n: B[ep].items.length, active: B[ep].items.filter(x => act(x) === true || act(x) === 'active' || act(x) === 'Active').map(x => nm(x) + ' @' + mod(x)) };
  res[app].blueprints = Object.fromEntries(Object.entries(B.blueprints).map(([k, v]) => [k, v.map(x => nm(x) + (act(x) ? ' [active]' : ''))]));
}
return res;
