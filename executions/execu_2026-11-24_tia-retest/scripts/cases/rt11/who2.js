const r = await api('GET', '/iam/users?limit=200'); const us = arr(r.j?.data); console.log(r.s, us.length, JSON.stringify(Object.keys(us[0] || {})));
const pick = us.filter(u => /Customer Experience Specialists 1|Mahmoud|Dev Team|QA Team|Test User/i.test(JSON.stringify(u))).map(u => ({ n: u.display_name || u.full_name || u.name, p: JSON.stringify(u.profile || u.profiles || u.profile_id || u.role).slice(0, 80), st: u.status }));
console.log(JSON.stringify(pick, null, 1));
const d = (await api('GET', '/agents/075044c6-ffea-5c95-a329-ff3416064fbb')).j?.data; console.log(JSON.stringify(Object.keys(d || {})), JSON.stringify(d?.definition ? Object.keys(d.definition) : ''), JSON.stringify(d?.definition?.audience || d?.definition?.access || d?.access || '').slice(0, 300));
