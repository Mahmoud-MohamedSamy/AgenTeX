const k = JSON.stringify((await api('GET', '/iam/me/permissions')).j?.data); console.log((k.match(/"[^"]*(report|dashboard)[^"]*"/gi) || []).filter((v, i, a) => a.indexOf(v) === i).join(' ').slice(0, 900));
const r = await api('POST', '/reporting/reports', {}); console.log('create report {} ->', r.s, String(r.t).slice(0, 220));
const d = await api('POST', '/reporting/dashboards', {}); console.log('create dashboard {} ->', d.s, String(d.t).slice(0, 220));
