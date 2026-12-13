const H = { 'x-app-key': 'crm' }; const o = {};
for (const q of ['limit=500', 'take=500', 'page_size=500', 'per_page=500', 'page=2']) { const r = await api('GET', '/workflow/rules?' + q, undefined, H); o[q] = arr(r.j?.data).length + ' meta ' + short(r.j?.meta, 160); }
return o;
