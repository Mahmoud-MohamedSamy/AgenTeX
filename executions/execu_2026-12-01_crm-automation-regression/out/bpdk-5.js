eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const r = await api('GET', '/iam/permissions?app_key=crm'); const t = JSON.stringify(r.j?.data || '');
const keys = [...new Set(t.match(/"(key|code|name|permission)"\s*:\s*"[^"]+"/g) || [])].map(s => s.split(':').slice(1).join(':').replace(/"/g, '').trim());
const prof = arr((await api('GET', '/iam/profiles?app_key=crm')).j?.data).find(x => x.name === 'User');
const pu = JSON.stringify((await api('GET', `/iam/profiles/${prof.profileId}/permissions?app_key=crm`)).j?.data || '');
return { n: keys.length, sample: keys.slice(0, 15), bp: keys.filter(k => /blueprint|process|automation|workflow/i.test(k)).slice(0, 25), userSample: pu.slice(0, 600) };
