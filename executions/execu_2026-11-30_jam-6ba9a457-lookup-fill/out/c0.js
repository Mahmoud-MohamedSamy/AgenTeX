const out = {}; const fl = arr((await api('GET', `/modules/${ST.TGT}/fields`)).j?.data); const f = fl.find(x => x.fieldName === 'lk_a');
ST.F = Object.fromEntries(fl.map(x => [x.fieldName, x.id])); saveState();
const fill = [{ source: 'name', target: 't_name' }, { source: 'src_city', target: 't_city' }, { source: 'src_code', target: 't_code' }];
const opts = { ...f.datatypeOptions, lookup_auto_fill: fill };
for (const [m, p, b] of [['PATCH', `/modules/${ST.TGT}/fields/${f.id}`, { datatypeOptions: opts }], ['PUT', `/modules/${ST.TGT}/fields/${f.id}`, { ...f, datatypeOptions: opts }], ['PATCH', `/modules/${ST.TGT}/fields`, { fields: [{ id: f.id, datatypeOptions: opts }] }]]) {
  const r = await api(m, p, b); out[m + ' ' + p.replace(ST.TGT, 'M').replace(f.id, 'F')] = E(r).slice(0, 250); if (r.s < 300) break; }
const g = arr((await api('GET', `/modules/${ST.TGT}/fields`)).j?.data).find(x => x.fieldName === 'lk_a'); out.after = short(g.datatypeOptions?.lookup_auto_fill, 300);
return out;
