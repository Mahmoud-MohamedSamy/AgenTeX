const st = JSON.parse(fs.readFileSync(RUN + '/out/state.json', 'utf8'));
const ul = arr((await api('GET', '/iam/users?app_key=crm&per_page=100&page=1')).j?.data);
const nm = id => ul.find(u => u.userId === id)?.displayName || id;
const res = {};
for (const [name, id] of Object.entries(st.leads)) {
  const r = await api('GET', `/modules/${L}/records/${id}`);
  const k = name.split('-')[1];
  (res[k] = res[k] || []).push(name.split('-')[2] + ':' + nm(flat(r.j?.data?.data).owner));
}
// who is online now (active, unexpired sessions)
const act = {}; const lh = await api('GET', '/audit/login-history?limit=100');
for (const x of arr(lh.j?.data)) if (x.status === 'active' && new Date(x.expires_at) > new Date()) act[x.user_name] = (act[x.user_name] || 0) + 1;
const ex = {};
for (const [k, id] of Object.entries(st.rules)) { const r = await api('GET', `/workflow/executions?ruleId=${id}&take=10`); ex[k] = r.s + ' ' + arr(r.j?.data).map(x => x.outcome).join(','); }
return { owners: res, activeSessionsNow: act, executions: ex };
