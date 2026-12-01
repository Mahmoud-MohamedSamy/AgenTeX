const SN = 'QA RT28 Dist'; const r = await api('GET', '/desk/ticket-statuses'); log('get', r.s, r.t.slice(0, 200));
if (r.s === 200) { const c = r.j.data.statuses; log('type', c.find(s => s.value === SN)?.type); }
