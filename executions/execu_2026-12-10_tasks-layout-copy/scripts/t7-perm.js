const out = [];
const pr = await api('GET', '/iam/profiles?app_key=crm'); const list = arr(pr.j); const mgr = list.find(p => p.name === 'Branch Staff');
out.push('profile keys: ' + Object.keys(mgr).join(','));
fs.writeFileSync(RUN + '/out/p7-profiles.json', pr.t);
const keys = [...new Set((pr.t.match(/"[a-z_]+(\.[a-z_]+)+"/g) || []).map(s => s.replace(/"/g, '')))];
out.push('dotted keys in profiles: ' + keys.length + ' → ' + keys.filter(k => /record|delete|import|export|recycle|bin|purge|module/i.test(k)).slice(0, 60).join(', '));
for (const p of ['/iam/permissions?app_key=crm', '/iam/permissions/catalog?app_key=crm', `/iam/profiles/${mgr.id}/permissions?app_key=crm`]) { const r = await api('GET', p); out.push(p + ' ' + r.s + ' ' + r.t.slice(0, 200)); if (r.s === 200) fs.writeFileSync(RUN + '/out/p7-' + p.split('/').pop().split('?')[0] + '.json', r.t); }
return out;
