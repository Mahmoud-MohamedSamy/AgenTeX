const pr = arr((await api('GET', '/iam/profiles?limit=300')).j?.data); const ca = pr.find(x => x.name === 'CRM Admin'); const da = pr.find(x => x.name === 'Desk Administrator');
const o = { keys: Object.keys(ca || {}).join(','), ca: JSON.stringify(ca).slice(0, 300) };
for (const p of [ca, da]) { const id = p.profileId; for (const h of ['crm', 'desk']) { process.env.APPKEY = h; } const r = await api('GET', `/iam/profiles/${id}/permissions`); const s = JSON.stringify(r.j || r.t); o[p.name] = r.s + ' tia=' + s.includes('ai:tia:use') + ' ai=' + (s.match(/ai:[a-z:]+/g) || []).filter((v, i, a) => a.indexOf(v) === i).join(',') + ' ' + s.slice(0, 150); }
return o;
