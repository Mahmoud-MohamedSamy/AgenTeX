const M = 'a9d87b62-b704-4c2e-b2d5-1b745d7c2065'; const out = {};
const fl = arr((await api('GET', `/modules/${M}/fields`)).j?.data);
for (const x of fl.filter(x => ['agency', 'related_to'].includes(x.fieldName))) out['field ' + x.fieldName] = short({ dt: x.datatypeKey, opts: x.datatypeOptions }, 600);
const d = (await api('GET', `/modules/${M}/layouts/40c084f2-f062-45d5-ac70-132a7597fac0`)).j?.data;
const v = d.views.CREATE; out.createViewKeys = Object.keys(v); out.layoutTop = Object.keys(v.layout || {});
const sec = v.layout.sections[0]; out.secKeys = Object.keys(sec); out.colKeys = Object.keys(sec.columns[0]);
const fld = sec.columns[0].fields.find(x => x.apiName === 'related_to') || sec.columns.flatMap(c => c.fields).find(x => x.apiName === 'related_to'); out.fieldEntryKeys = fld && Object.keys(fld);
return out;
