const out = {}; const f = arr((await api('GET', `/modules/${ST.TGT}/fields`)).j?.data).find(x => x.fieldName === 'lk_a'); out.lk_a_opts = Object.keys(f.datatypeOptions || {}); out.lk_a_keys = Object.keys(f);
const g = arr((await api('GET', `/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/fields`)).j?.data).find(x => x.fieldName === 'agency'); out.tasks_agency_opts = Object.keys(g.datatypeOptions || {});
return out;
