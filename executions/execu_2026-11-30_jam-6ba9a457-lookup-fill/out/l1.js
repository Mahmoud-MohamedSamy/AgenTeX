const out = {}; const T = ST.TGT; const L = '231ec35f-875c-4380-83f2-46d4d630d1df';
const d = (await api('GET', `/modules/${T}/layouts/${L}`)).j?.data; const fl = arr((await api('GET', `/modules/${T}/fields`)).j?.data);
const want = ['lk_a', 'lk_b', 't_name', 't_city', 't_code', 't_num', 't_text', 't_pick', 't_email', 't_date', 't_secret', 't_auto'];
for (const vk of Object.keys(d.views)) { const v = d.views[vk]; const col = v.layout.sections[0].columns[0]; const have = new Set(v.layout.sections.flatMap(s => s.columns.flatMap(c => c.fields.map(f => f.fieldName || f.apiName))));
  let o = col.fields.length; for (const n of want) if (!have.has(n)) { const f = fl.find(x => x.fieldName === n); col.fields.push({ id: f.id, apiName: f.apiName, fieldName: f.fieldName, labels: f.labels, datatypeKey: f.datatypeKey, fieldOrder: o++, config: { ...(f.config || {}), required: false, unique: false, requiredPerLayout: false }, isSystemField: false, isDeletable: true, isSystemManaged: false, datatypeOptions: f.datatypeOptions }); }
  v.layout.unusedFieldIds = (v.layout.unusedFieldIds || []).filter(id => !want.some(n => fl.find(x => x.fieldName === n)?.id === id)); }
const r = await api('PUT', `/modules/${T}/layouts/${L}`, { rowVersion: d.rowVersion, name: d.name, views: d.views, dependencies: d.dependencies || [] }); out.put = E(r).slice(0, 300);
const g = (await api('GET', `/modules/${T}/layouts/${L}`)).j?.data; for (const vk of Object.keys(g.views)) out[vk] = g.views[vk].layout.sections.flatMap(s => s.columns.flatMap(c => c.fields.map(f => f.fieldName || f.apiName))).join(',');
return out;
