const L = arr((await api('GET', '/agents/tia/conversations?limit=100')).j?.data).filter(c => (c.created_at || c.updated_at || '') >= '2026-12-09T09:50');
if (process.env.DEL) { const t = L.filter(c => c.id === process.env.DEL); for (const c of t) { const r = await api('DELETE', `/agents/tia/conversations/${c.id}`); ledger('RT9 UI chat deleted ' + c.title + ' ' + r.s); } }
return L.map(c => [c.id, c.title, (c.created_at || '').slice(11, 19)]);
