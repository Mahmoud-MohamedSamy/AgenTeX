const U = { tu2: '51666421-12cb-426e-b91e-3003a2a1f923', samy: 'd23fb4e0-248d-41f6-af60-d28885a7007e' };
const HR = '5533f730-cd59-4432-970b-86090192787d', SUP = '11111111-1111-1111-1111-111111111104', GRP = '0c13cde7-d460-41ad-b527-56e8c2604f69';
const base = (await api('GET', '/workflow/rules/0241517c-e838-479c-8978-5792f6d87a19')).j.data;
const T = [
  ['UOFF', 'SpecificUser', U.tu2, true, 2],
  ['UON', 'SpecificUser', U.samy, true, 2],
  ['OU', 'OrgUnitRoundRobin', HR, true, 8],
  ['PRON', 'RoleRoundRobin', SUP, true, 6],
  ['PROFF', 'RoleRoundRobin', SUP, false, 6],
  ['GR', 'UserGroupRoundRobin', GRP, true, 8],
];
const st = { rules: {}, leads: {} };
const o = {};
for (const [k, kind, val, online] of T) {
  const b = JSON.parse(JSON.stringify(base));
  for (const x of ['id', 'createdAt', 'updatedAt', 'createdBy', 'updatedBy', 'version', 'position', 'appKey']) delete b[x];
  b.name = 'QA OAO ' + k; b.criteria.stringValue = 'QAOAO-' + k + '-';
  const a = b.actions[0]; delete a.id; a.ownerTargetKind = kind; a.ownerValue = val; a.ownerOnlyOnlineUsers = online; a.ownerNotifyByEmail = false; a.ownerTransferRelatedRecords = false;
  b.isActive = true;
  const r = await api('POST', '/workflow/rules', b);
  o['rule ' + k] = r.s + (r.s >= 300 ? ' ' + r.t.slice(0, 300) : '');
  if (r.j?.data?.id) { st.rules[k] = r.j.data.id; ledger(`rule QA OAO ${k} ${r.j.data.id}`); }
}
fs.writeFileSync(RUN + '/out/state.json', JSON.stringify(st, null, 1));
if (Object.keys(st.rules).length !== T.length) return o;
await sleep(5000);
for (let i = 1; i <= 8; i++) for (const [k, , , , n] of T) {
  if (i > n) continue;
  const name = `QAOAO-${k}-${i}`;
  const r = await api('POST', `/modules/${L}/records`, { data: [{ field: 'first_name', value: enc(name) }, { field: 'last_name', value: enc('QA OAO') }], layout_id: 'bf971461-2edc-45f2-b6e4-6e180aa64288' });
  if (r.j?.data?.id) { st.leads[name] = r.j.data.id; ledger(`lead ${name} ${r.j.data.id}`); } else o['lead ' + name] = r.s + ' ' + r.t.slice(0, 200);
  fs.writeFileSync(RUN + '/out/state.json', JSON.stringify(st, null, 1));
  await sleep(1500);
}
o.leads = Object.keys(st.leads).length;
return o;
