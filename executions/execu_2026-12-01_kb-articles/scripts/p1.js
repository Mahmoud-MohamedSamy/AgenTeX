const o = {};
for (const p of ['/desk/kb/articles/6d2442dc-41b0-4990-9317-18e850f1a476', '/desk/kb/categories/6955e0a8-8f55-48b1-a5a1-3b08ab53e622', '/help-centers', '/help-centers/department-assignments', '/help-centers/multi-brand']) { const r = await api.O('GET', p); o[p] = r.s + ' ' + short(r.j?.data, 2500); }
const hc = arr((await api.O('GET', '/help-centers')).j?.data);
for (const h of hc.slice(0, 5)) { const k = h.help_center_key || h.id; const r = await api.O('GET', `/help-centers/${encodeURIComponent(k)}/widgets`); o['widgets ' + k] = r.s + ' ' + short(r.j?.data, 1200); }
return o;
