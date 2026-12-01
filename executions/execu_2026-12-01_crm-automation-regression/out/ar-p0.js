const L = '841043e1-c078-41f9-8d6e-dfd61bee45c3';
const r = await api('GET', `/modules/${L}/records?page=1`);
const x = arr(r.j?.data)[0];
const one = (await api('GET', `/modules/${L}/records/${x.id}`)).j?.data;
const f = arr((await api('GET', `/modules/${L}/fields`)).j?.data).filter(f => f.required || /owner|status|source|first|last|name|phone/.test(f.fieldName)).map(f => f.fieldName + ':' + f.datatypeKey + (f.required ? '!' : ''));
const ex = await api('GET', '/workflow/executions?limit=3');
return { topKeys: Object.keys(one), owner: one.owner_id || one.ownerId, source: one.source, fields: f, exKeys: Object.keys(arr(ex.j?.data)[0] || {}), exS: ex.s };
