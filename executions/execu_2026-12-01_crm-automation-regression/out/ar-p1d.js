eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const id = '2a589d33-5fd5-410a-9200-251cde6a55fc', o = {};
for (const q of ['recordId=' + id, 'record_id=' + id, 'sort=evaluatedAt&direction=desc', 'sortDir=desc', 'order=desc', 'page=1&per_page=5', 'moduleId=' + L + '&limit=5']) { const r = await api('GET', '/workflow/executions?' + q); const it = arr(r.j?.data); o[q.slice(0, 30)] = r.s + ' n=' + it.length + ' first=' + (it[0]?.evaluatedAt || '') + ' rec=' + (it[0]?.recordId || '').slice(0, 8) + ' meta=' + short(Object.keys(r.j || {}).concat(Object.keys(r.j?.meta || r.j?.pagination || {})), 120); }
const r = await api('GET', `/modules/${L}/records/${id}`); o.rec = short(r.j?.data?.data?.filter(x => /owner/.test(x.field)), 200); o.meta = short(r.j?.data?.field_meta, 300);
const tl = await api('GET', `/modules/${L}/records/${id}/timeline?limit=20`); o.tl = tl.s + ' ' + short(arr(tl.j?.data).map(x => x.action || x.type || x.kind), 300);
return o;
