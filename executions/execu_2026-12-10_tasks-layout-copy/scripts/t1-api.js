const R = [];
const rec = (id, verdict, note) => { R.push(`${id} ${verdict}: ${note}`); result(id, verdict, note); };
// P8 server half: new, not completed task without location
let r = await mk('P8 new no location', { country: 'Egypt', task_category: 'Visits', survey: 'Not selected' }); keep(r);
rec('P8-server', r.s === 201 ? 'PASS' : 'FAIL', `new Not Started task, no Check-in Location → ${r.s} ${r.s >= 300 ? msg(r) : ''}`);
// P1 server half
r = await mk('P1a country map', { country: 'Egypt', task_category: 'Visits', survey: 'UAE Regular Survey' }); keep(r);
rec('P1-server-country', r.s >= 400 ? 'PASS' : 'FAIL', `Egypt + UAE Regular Survey → ${r.s} ${msg(r)}`);
r = await mk('P1b category', { country: 'Egypt', task_category: 'Visits', survey: 'Egy Inspection Survey' }); keep(r);
rec('P1-server-category', r.s >= 400 ? 'PASS' : 'FAIL', `Visits + Egy Inspection Survey → ${r.s} ${msg(r)}`);
r = await mk('P1c allowed', { country: 'Egypt', task_category: 'Visits', survey: 'Egy Regular Survey', ...EGY_REG }); keep(r);
rec('P1-server-allowed', r.s === 201 ? 'PASS' : 'FAIL', `Egypt + Visits + Egy Regular (questions filled) → ${r.s} ${r.s >= 300 ? msg(r) : ''}`);
// P2 Subject free text (validation rule)
r = await mk('P2 free subject', { subject: 'QA free text subject', country: 'Egypt', task_category: 'Visits', survey: 'Not selected' }); keep(r);
rec('P2-rule', r.s >= 400 ? 'PASS' : 'FAIL', `free-text Subject → ${r.s} ${msg(r)}`);
// P3 server message when completing without survey/location
r = await mk('P3 complete empty', { status: 'Completed', country: 'Egypt', task_category: 'Visits', survey: 'Not selected' }); keep(r);
rec('P3-server', 'INFO', `Completed with no survey/location → ${r.s} ${msg(r)}`);
fs.writeFileSync(RUN + '/out/p3-server-response.json', r.t);
return R;
