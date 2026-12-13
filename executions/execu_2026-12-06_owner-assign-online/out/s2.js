const U = { tu2: '51666421-12cb-426e-b91e-3003a2a1f923', m15: '3445ec4a-020e-4f12-b156-dd2de7610164' };
const HR = '5533f730-cd59-4432-970b-86090192787d', SUP = '11111111-1111-1111-1111-111111111104', GRP = '0c13cde7-d460-41ad-b527-56e8c2604f69';
const ul = arr((await api('GET', '/iam/users?app_key=crm&per_page=100&page=1')).j?.data);
const pr = arr((await api('GET', '/iam/profiles?app_key=crm')).j?.data);
const MGR = pr.find(p => p.name === 'Manager')?.profileId;
const mgrUsers = ul.filter(u => JSON.stringify(u.profileNames).includes('"Manager"')).map(u => u.displayName);
const base = (await api('GET', '/workflow/rules/0241517c-e838-479c-8978-5792f6d87a19')).j.data;
// [key, kind, value, online, leads, creator]
const T = [
  ['JAM', 'UserGroupRoundRobin', GRP, true, 6, 'm15'],
  ['GRC', 'UserGroupRoundRobin', GRP, false, 6, 'own'],
  ['UOFF', 'SpecificUser', U.tu2, true, 2, 'own'],
  ['UON', 'SpecificUser', U.m15, true, 2, 'own'],
  ['OU', 'OrgUnitRoundRobin', HR, true, 6, 'own'],
  ['OUC', 'OrgUnitRoundRobin', HR, false, 6, 'own'],
  ['SUPON', 'RoleRoundRobin', SUP, true, 2, 'own'],
  ['SUPOFF', 'RoleRoundRobin', SUP, false, 2, 'own'],
  ['MGRON', 'RoleRoundRobin', MGR, true, 4, 'own'],
];
const st = { rules: {}, leads: {}, mgrUsers };
const o = { mgrUsers };
for (const [k, kind, val, online] of T) {
  const b = JSON.parse(JSON.stringify(base));
  for (const x of ['id', 'createdAt', 'updatedAt', 'createdBy', 'updatedBy', 'version', 'position', 'appKey']) delete b[x];
  b.name = 'QA OAO2 ' + k; b.criteria.stringValue = 'QAOAO2-' + k + '-';
  const a = b.actions[0]; delete a.id; a.ownerTargetKind = kind; a.ownerValue = val; a.ownerOnlyOnlineUsers = online; a.ownerNotifyByEmail = false; a.ownerTransferRelatedRecords = false;
  b.isActive = true;
  const r = await api('POST', '/workflow/rules', b);
  if (r.j?.data?.id) { st.rules[k] = r.j.data.id; ledger(`rule QA OAO2 ${k} ${r.j.data.id}`); } else o['rule ' + k] = r.s + ' ' + r.t.slice(0, 300);
}
fs.writeFileSync(RUN + '/out/state2.json', JSON.stringify(st, null, 1));
if (Object.keys(st.rules).length !== T.length) return o;
const m15 = as('mahmoud.mahamed1515');
await sleep(5000);
for (let i = 1; i <= 6; i++) for (const [k, , , , n, who] of T) {
  if (i > n) continue;
  const name = `QAOAO2-${k}-${i}`;
  const call = who === 'm15' ? m15 : api;
  const r = await call('POST', `/modules/${L}/records`, { data: [{ field: 'first_name', value: enc(name) }, { field: 'last_name', value: enc('QA OAO') }], layout_id: 'bf971461-2edc-45f2-b6e4-6e180aa64288' });
  if (r.j?.data?.id) { st.leads[name] = r.j.data.id; ledger(`lead ${name} ${r.j.data.id}`); } else o['lead ' + name] = r.s + ' ' + r.t.slice(0, 200);
  fs.writeFileSync(RUN + '/out/state2.json', JSON.stringify(st, null, 1));
  await sleep(1500);
}
o.leads = Object.keys(st.leads).length;
return o;
