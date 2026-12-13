// probe: read the user's rule shape (read-only) and profile ids
const r = await api('GET', '/workflow/rules/0241517c-e838-479c-8978-5792f6d87a19');
const d = r.j?.data;
const pr = arr((await api('GET', '/iam/profiles?app_key=crm')).j?.data);
return { s: r.s, keys: Object.keys(d || {}), profKeys: Object.keys(pr[0] || {}), sup: pr.filter(p => /Supervisor/.test(p.name)).map(p => short(p, 200)) };
