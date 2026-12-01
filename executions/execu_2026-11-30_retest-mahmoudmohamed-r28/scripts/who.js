for (const p of ['/iam/me', '/iam/users/me', '/iam/me/apps', '/iam/me/access']) { const r = await api('GET', p); log(p, r.s, JSON.stringify(r.j?.data || r.j?.error).replace(/"email":"[^"]*"/g, '"email":"<hidden>"').slice(0, 900)); }
const m = await api('GET', '/modules'); log('crm modules', m.s, L(m.j?.data).length);
