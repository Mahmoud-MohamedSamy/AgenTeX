const mods = { leads: '841043e1-c078-41f9-8d6e-dfd61bee45c3', deals: 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430', tasks: 'a9d87b62-b704-4c2e-b2d5-1b745d7c2065', custom: ST.CUSTOM };
const o = {};
for (const [k, M] of Object.entries(mods)) {
  const f = arr((await api('GET', `/modules/${M}/fields`)).j?.data);
  o[k] = f.filter(x => !x.isSystemField || ['owner','name','first_name','last_name','full_name','subject','deal_name','lead_status','lead_source','stage','status','amount','type','description','email','tags','priority','due_date'].includes(x.fieldName))
    .map(x => x.fieldName + ':' + x.datatypeKey + (x.required ? '!' : '') + ((x.datatypeOptions?.allowed_values || x.datatypeOptions?.values || x.options) ? '[' + String(JSON.stringify(x.datatypeOptions?.allowed_values || x.datatypeOptions?.values || x.options)).slice(0, 160) + ']' : '')).join(' | ');
}
return o;
