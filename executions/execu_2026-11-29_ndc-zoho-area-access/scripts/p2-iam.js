const r = {};
for (const [n, p] of [['profiles', '/iam/profiles?app_key=crm'], ['profilesAll', '/iam/profiles'], ['orgunits', '/iam/org-units?app_key=crm'], ['orgunitsAll', '/iam/org-units'],
  ['users', '/iam/users?app_key=crm&limit=500&take=500'], ['hier', '/settings/resolved?app_key=general&key=general.company.hierarchy.preference&scope_type=Org'],
  ['agencyModule', '/modules/30afae33-6713-4131-9e2e-c8b4686cd86a'], ['tasksModule', '/modules/aba3d8b1-3e99-48d3-bfb5-687f1e9f947d'],
  ['agencyFields', '/modules/30afae33-6713-4131-9e2e-c8b4686cd86a/fields'], ['tasksFields', '/modules/aba3d8b1-3e99-48d3-bfb5-687f1e9f947d/fields'],
  ['agencyViews', '/modules/30afae33-6713-4131-9e2e-c8b4686cd86a/views'], ['tasksViews', '/modules/aba3d8b1-3e99-48d3-bfb5-687f1e9f947d/views']]) {
  const x = await get(p); save(n, x.j); const d = x.j && (x.j.data !== undefined ? x.j.data : x.j);
  r[n] = x.s + ' ' + (Array.isArray(d) ? 'array ' + d.length : (d && typeof d === 'object' ? 'keys ' + Object.keys(d).slice(0, 25).join(',') : x.t.slice(0, 200)));
  if (x.j && x.j.meta) r[n] += ' meta ' + JSON.stringify(x.j.meta).slice(0, 150);
}
return r;
