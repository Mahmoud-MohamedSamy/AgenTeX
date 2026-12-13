const st = JSON.parse(fs.readFileSync(RUN + '/out/state2.json', 'utf8'));
const o = { rules: [], leads: {} };
for (const [k, id] of Object.entries(st.rules)) { const r = await api('DELETE', `/workflow/rules/${id}`); o.rules.push(k + ':' + r.s); ledger(`deleted rule QA OAO2 ${k} ${r.s}`); }
for (const [n, id] of Object.entries(st.leads)) { const r = await api('DELETE', `/modules/${L}/records/${id}`); o.leads[r.s] = (o.leads[r.s] || 0) + 1; ledger(`deleted lead ${n} ${r.s}`); }
const left = arr((await api('GET', '/workflow/rules?take=200')).j?.data).filter(r => /^QA OAO2/.test(r.name)).length;
const ll = arr((await api('GET', `/modules/${L}/records?page=1&per_page=50&sort_by=created_at&sort_dir=desc`)).j?.data).filter(r => /QAOAO2/.test(flat(r.data).first_name || '')).length;
return { ...o, rulesLeft: left, leadsLeft: ll };
