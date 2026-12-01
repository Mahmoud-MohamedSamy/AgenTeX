eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const base = (n, p, states, trs) => ({ name: n, description: 'regression 1 Dec', moduleKey: 'leads', layoutId: L_STD, targetField: 'lead_source', continuous: false, entryCriteria: { op: 'startsWith', field: 'first_name', value: p }, states, transitions: trs });
const own = { allowedUserIds: [], allowOwner: true, allowedRoles: [] };
const S3 = () => [st('chat', 0), st('web', 1), st('referral', 2, true)];
const o = {};
const defs = [
  base('QA REG BP 13 note attach', 'QA REG BP 13', S3(), [tr('t0', 'QA REG 13 note', 'chat', 'web', [], own, { requireNote: true }), tr('t1', 'QA REG 13 attach', 'web', 'referral', [], own, { requireAttachment: true })]),
  base('QA REG BP 23 parallel', 'QA REG BP 23', S3(), [tr('tp', 'QA REG 23 parallel', 'chat', 'web', [setF('description', 'QA REG BP23 parallel done')], own, {}, { subTransitions: [{ id: 'st_a', name: 'QA REG 23 part A', color: '#2563eb', before: {}, during: {} }, { id: 'st_b', name: 'QA REG 23 part B', color: '#2563eb', before: {}, during: {} }] }), tr('t1', 'QA REG 23 go referral', 'web', 'referral', [], own)]),
  base('QA REG BP 24 automatic', 'QA REG BP 24', [st('chat', 0, false, { autoTransitionId: 't0', autoTransitionAfterMinutes: 2 }), st('web', 1), st('referral', 2, true)], [tr('t0', 'QA REG 24 auto', 'chat', 'web', [setF('description', 'QA REG BP24 auto after')], own), tr('t1', 'QA REG 24 go referral', 'web', 'referral', [], own)]),
  base('QA REG BP 25 sla', 'QA REG BP 25', [st('chat', 0, false, { slaMinutes: 1, slaEscalation: [setF('description', 'QA REG BP25 SLA escalated'), { kind: 'sendNotification', title: 'QA REG BP 25 SLA notification', body: 'QA REG BP 25', notifyOwner: true, recipientMode: 'owner' }] }), st('web', 1), st('referral', 2, true)], [tr('t0', 'QA REG 25 go web', 'chat', 'web', [], own), tr('t1', 'QA REG 25 go referral', 'web', 'referral', [], own)]),
  base('QA REG BP 27 first', 'QA REG BP 27', S3(), [tr('t0', 'QA REG 27 FIRST go', 'chat', 'web', [], own), tr('t1', 'QA REG 27 FIRST end', 'web', 'referral', [], own)]),
  base('QA REG BP 27 second', 'QA REG BP 27', S3(), [tr('t0', 'QA REG 27 SECOND go', 'chat', 'web', [], own), tr('t1', 'QA REG 27 SECOND end', 'web', 'referral', [], own)]),
];
for (const d of defs) { if (SB.bps?.[d.name]) { o[d.name] = 'exists'; continue; } const c = await bpCreate(LEADS, d, true); o[d.name] = c.id ? (c.id.slice(0, 8) + ' on=' + c.on) : c.err; }
return o;
