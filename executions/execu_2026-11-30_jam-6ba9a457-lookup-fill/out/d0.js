const M = 'a9d87b62-b704-4c2e-b2d5-1b745d7c2065'; const out = {};
const f = await api('GET', `/modules/${M}/fields`); const fl = arr(f.j?.data);
for (const x of fl.filter(x => ['agency', 'related_to'].includes(x.fieldName))) out['field ' + x.fieldName] = short({ id: x.id, dt: x.datatypeKey, opts: x.datatypeOptions, cfg: x.config }, 900);
const ls = await api('GET', `/modules/${M}/layouts`); out.layouts = arr(ls.j?.data).map(l => l.id.slice(0, 8) + ' ' + l.name + ' views=' + Object.keys(l.views || {}).join('/'));
const lay = await api('GET', `/modules/${M}/layouts/40c084f2-f062-45d5-ac70-132a7597fac0`); const d = lay.j?.data;
out.layoutKeys = Object.keys(d || {}); out.viewKeys = Object.keys(d?.views || {}); out.rowVersion = d?.rowVersion;
for (const v of Object.keys(d?.views || {})) { const s = JSON.stringify(d.views[v]); out['view ' + v] = (s.match(/"apiName":"(agency|related_to)"[^]*?lookup_auto_fill":\[[^\]]*\]/g) || []).map(x => x.slice(0, 60) + '…' + (x.match(/lookup_auto_fill":\[[^\]]*\]/) || [''])[0].slice(0, 200)); }
return out;
