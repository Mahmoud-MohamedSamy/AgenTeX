eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {};
for (const p of ['/iam/permissions?app_key=crm', '/iam/permissions/catalog?app_key=crm', '/iam/permission-catalog?app_key=crm', '/iam/profiles/permissions?app_key=crm']) { const r = await api('GET', p); o[p] = r.s; if (r.s === 200) { const t = JSON.stringify(r.j?.data || ''); o.bpKeys = [...new Set(t.match(/"[a-z_]+(:[a-z_]+)+"/g) || [])].filter(k => /blueprint|workflow:(rule|approval|review|assignment)/i.test(k)).slice(0, 30); break; } }
const prof = arr((await api('GET', '/iam/profiles?app_key=crm')).j?.data).find(x => x.name === 'User');
for (const p of [`/iam/profiles/${prof.profileId}/permissions?app_key=crm`, `/iam/profiles/${prof.profileId}?app_key=crm`]) { const r = await api('GET', p); o[p.replace(prof.profileId, '{User}')] = r.s; if (r.s === 200) { o.userProfileBp = (JSON.stringify(r.j?.data).match(/"[a-z_]+(:[a-z_]+)+"/g) || []).filter(k => /blueprint/.test(k)); break; } }
return o;
