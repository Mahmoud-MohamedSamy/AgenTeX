eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {};
for (const [k, M] of [['leads', LEADS], ['deals', DEALS], ['tasks', TASKS], ['custom', CUSTOM]]) {
  const f = arr((await api('GET', `/modules/${M}/fields`)).j?.data);
  o[k + ' req'] = f.filter(x => x.required).map(x => x.fieldName).join(',');
  for (const n of ['lead_source', 'stage', 'priority', 'status', 'reg_stage', 'lead_status']) { const x = f.find(y => y.fieldName === n); if (x) o[k + ' ' + n] = x.datatypeKey + ' ' + short(x.datatypeOptions?.allowed_values || x.datatypeOptions?.values || x.datatypeOptions, 300); }
}
const p = await api('GET', `/modules/${DEALS}/pipelines?layout_id=${D_LAY}`); o.pipe = short(p.j?.data, 600);
const mods = arr((await api('GET', '/modules?limit=200')).j?.data); o.labels = mods.filter(m => [LEADS, DEALS, TASKS].includes(m.id)).map(m => m.key + '=' + (m.labels?.en || m.name));
return o;
