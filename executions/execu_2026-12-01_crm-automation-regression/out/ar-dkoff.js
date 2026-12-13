eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const d = (m, p, b) => api(m, p, b, { 'x-app-key': 'desk' });
const id = AR.dk.rules['QA REG DK c'];
const o = {};
for (const q of ['', '?type=direct', '?type=direct&limit=200', '?limit=200']) { const r = await d('GET', '/desk/assignment-rules' + q); const it = arr(r.j?.data); const items = it.length ? it : arr(r.j?.data?.rules || r.j?.data?.direct || []); const x = items.find(y => y.id === id); o[q || 'none'] = r.s + ' n=' + items.length + ' found=' + (x ? 'active=' + x.is_active : 'no') + ' shape=' + short(Object.keys(r.j?.data || {}), 80); if (x && x.is_active) { const p = await d('PUT', '/desk/assignment-rules/' + id, { ...x, is_active: false }); o.put = E(p).slice(0, 150); } }
return o;
