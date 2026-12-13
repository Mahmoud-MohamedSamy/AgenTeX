const R = []; const rec = (id, v, n) => { R.push(`${id} ${v}: ${n}`); result(id, v, n); };
let r = await mk('P1a country map filled', { country: 'Egypt', task_category: 'Visits', survey: 'UAE Regular Survey', ...fill('uae_reg_') }); keep(r);
rec('P1-server-country', r.s >= 400 ? 'PASS' : 'FAIL', `Egypt + Visits + UAE Regular Survey (questions filled) → ${r.s} ${r.s >= 300 ? msg(r) : 'SAVED (country map not enforced by server)'}`);
r = await mk('P1b category filled', { country: 'Egypt', task_category: 'Visits', survey: 'Egy Inspection Survey', ...fill('eg_insp_') }); keep(r);
rec('P1-server-category', r.s >= 400 ? 'PASS' : 'FAIL', `Egypt + Visits + Egy Inspection Survey (questions filled) → ${r.s} ${r.s >= 300 ? msg(r) : 'SAVED'}`);
r = await mk('P3b complete with location', { status: 'Completed', country: 'Egypt', task_category: 'Visits', survey: 'Not selected', check_in_location: LOC() }); keep(r);
rec('P3-server-b', 'INFO', `Completed, location set, Survey Not selected → ${r.s} ${msg(r)}`);
return R;
