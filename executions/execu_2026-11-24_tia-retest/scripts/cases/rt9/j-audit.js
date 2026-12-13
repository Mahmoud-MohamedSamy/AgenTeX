const ev = await api('GET', '/audit/events?limit=200'); const L = arr(ev.j?.data).filter(e => e.occurred_at >= '2026-12-09T10:15' && e.occurred_at <= '2026-12-09T10:35');
const acts = {}; for (const e of L) { const k = [e.app_key, e.action, e.target_type, e.source_channel].join(' | '); acts[k] = (acts[k] || 0) + 1; }
const pr = arr((await api('GET', '/iam/profiles?limit=300')).j?.data).filter(x => /^(CRM Admin|Desk Administrator|Admin)$/.test(x.name)); const P = {};
for (const p of pr) { for (const q of [`/iam/profiles/${p.id}/permissions?app_key=${p.app_key || p.appKey}`, `/iam/profiles/${p.id}/permissions`, `/iam/profiles/${p.id}`]) { const r = await api('GET', q); const s = JSON.stringify(r.j?.data || ''); P[p.name + ' ' + q.split('/').pop()] = r.s + ' len=' + s.length + ' tia=' + s.includes('ai:tia:use') + ' ai=' + (s.match(/ai:[a-z:]+/g) || []).filter((v, i, a) => a.indexOf(v) === i).join(','); } }
return { acts, P };
