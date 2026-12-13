eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const prof = arr((await api('GET', '/iam/profiles?app_key=crm')).j?.data);
const o = {};
for (const p of prof.filter(x => ['User', 'CRM Admin', 'Manager', 'Supervisor'].includes(x.name))) { const l = arr((await api('GET', `/iam/profiles/${p.profileId}/permissions?app_key=crm`)).j?.data); o[p.name] = l.filter(k => /blueprint|workflow|process|setup|settings\.automation|automation/i.test(k.permissionKey)).map(k => k.permissionKey + (k.effect === 'GRANT' ? '' : ' ' + k.effect)); }
return o;
