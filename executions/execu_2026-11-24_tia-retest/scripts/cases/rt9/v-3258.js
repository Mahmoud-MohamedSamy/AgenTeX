const pr = arr((await api('GET', '/iam/profiles?limit=300&app_key=crm')).j?.data); const ca = pr.find(x => x.name === 'CRM Admin');
const r = await api('GET', `/iam/profiles/${ca.profileId}/permissions?app_key=crm`); const d = arr(r.j?.data);
return { s: r.s, n: d.length, sample: JSON.stringify(d[0]).slice(0,200), tia: d.filter(x => JSON.stringify(x).includes('ai:tia')).map(x => JSON.stringify(x).slice(0,200)), ai: d.map(x => x.permissionKey || x.permission_key || x.key).filter(k => /^ai:/.test(k||'')) };
