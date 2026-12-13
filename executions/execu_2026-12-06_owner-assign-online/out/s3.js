const st = JSON.parse(fs.readFileSync(RUN + '/out/state2.json', 'utf8'));
const ul = arr((await api('GET', '/iam/users?app_key=crm&per_page=100&page=1')).j?.data);
const all = arr((await api('GET', '/iam/users?per_page=100&page=1')).j?.data);
const nm = id => (ul.find(u => u.userId === id) || all.find(u => u.userId === id))?.displayName || id;
const res = {};
for (const [name, id] of Object.entries(st.leads)) {
  const r = await api('GET', `/modules/${L}/records/${id}`);
  const k = name.split('-')[1];
  (res[k] = res[k] || []).push(name.split('-')[2] + ':' + nm(flat(r.j?.data?.data).owner));
}
const ex = {};
for (const [k, id] of Object.entries(st.rules)) { const r = await api('GET', `/workflow/executions?ruleId=${id}&take=10`); ex[k] = arr(r.j?.data).map(x => x.outcome + (x.error || x.message ? '(' + String(x.error || x.message).slice(0, 80) + ')' : '')).join(','); }
const act = [...new Set(arr((await api('GET', '/audit/login-history?limit=100')).j?.data).filter(x => x.status === 'active' && new Date(x.expires_at) > new Date()).map(x => x.user_name))];
const crmMembers = ['QA Team 1', 'Test User 1'].map(n => n + ' inCRMlist=' + !!ul.find(u => u.displayName === n));
return { owners: res, executions: ex, activeNow: act, crmMembers };
