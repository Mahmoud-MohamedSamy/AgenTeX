const R = []; const rec = (id, v, n) => { R.push(`${id} ${v}: ${n}`); result(id, v, n); };
const u = as('mahmoud.mahamed1515'); const MGR = '11111111-1111-1111-1111-111111111102';
const S = await stgFields(); const ag = S.find(f => f.apiName === 'agency'), sla = S.find(f => f.apiName === 'sla');
const agMod = ag.config.target_module_id; const one = arr((await api('GET', `/modules/${agMod}/records?limit=1`)).j)[0];
let r = await api('POST', `/modules/${TASKS}/field-permissions`, { fieldId: ag.id, profileId: MGR, permission: 'hidden' });
if (r.s >= 300) { R.push('POST single → ' + r.s + ' ' + msg(r)); r = await api('PUT', `/modules/${TASKS}/field-permissions`, { permissions: [{ fieldId: ag.id, profileId: MGR, permission: 'hidden' }] }); }
ledger(`field permission Agency hidden for Manager → ${r.s}`); R.push('set hidden → ' + r.s + ' ' + (r.s >= 300 ? msg(r) : ''));
const fp = arr((await api('GET', `/modules/${TASKS}/field-permissions`)).j); R.push('permissions now: ' + JSON.stringify(fp.map(x => [x.fieldName, x.profileId.slice(-3), x.permission])));
if (fp.length) {
  const meta = await u('GET', `/modules/${TASKS}/fields`); const seen = arr(meta.j).find(f => f.apiName === 'agency');
  R.push('Manager GET /fields: agency ' + (seen ? 'listed, permission=' + JSON.stringify(seen.permission || seen.fieldPermission || seen.access || null) : 'not listed'));
  const lay = await u('GET', `/modules/${TASKS}/layouts/${STD}`); R.push('Manager layout contains agency: ' + /"apiName":"agency"/.test(lay.t));
  r = await u('POST', `/modules/${TASKS}/records`, { layout_id: STD, data: data({ ...base('P9 hidden agency'), country: 'Egypt', task_category: 'Visits', survey: 'Not selected', agency: one.id }) }); keep(r);
  rec('P9-server', r.s >= 400 ? 'PASS' : 'FAIL', `Manager sends hidden Agency → ${r.s} ${r.s >= 300 ? msg(r) : 'SAVED'}`);
  r = await u('POST', `/modules/${TASKS}/records`, { layout_id: STD, data: data({ ...base('P9 no agency'), country: 'Egypt', task_category: 'Visits', survey: 'Not selected' }) }); keep(r);
  rec('P9-server-control', r.s === 201 ? 'PASS' : 'FAIL', `Manager same task without Agency → ${r.s} ${r.s >= 300 ? msg(r) : ''}`);
  r = await u('POST', `/modules/${TASKS}/records`, { layout_id: STD, data: data({ ...base('P9 sla'), country: 'Egypt', task_category: 'Visits', survey: 'Not selected', sla: 'QA' }) }); keep(r);
  rec('P9-server-sla', 'INFO', `Manager sends SLA (${sla.datatypeKey}, no read-only permission on staging) → ${r.s} ${r.s >= 300 ? msg(r) : 'SAVED'}`);
  for (const x of fp) { const d = await api('DELETE', `/modules/${TASKS}/field-permissions/${x.id}`); ledger(`removed field permission ${x.fieldName} → ${d.s}`); R.push('remove ' + d.s); }
  R.push('permissions after cleanup: ' + arr((await api('GET', `/modules/${TASKS}/field-permissions`)).j).length);
}
return R;
