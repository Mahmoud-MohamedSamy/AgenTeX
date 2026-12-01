eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const o = {}; const own = r => r ? (r.owner === undefined ? 'EMPTY' : who(r.owner)) : 'NOT FOUND';
async function rule(key, b) { if (!AR[key]) { const r = await mkRule(b, false); o['mk' + key] = r.s + (r.err ? ' ' + r.err.slice(0, 150) : ''); AR[key] = r.id; saveAR(); } return AR[key]; }
const G = n => sw('first_name', 'QA REG AR ' + n);
const eqS = (f, v) => ({ kind: 'Comparison', field: f, operator: 'Equal', value: { kind: 'string', stringValue: v } });
const S = (k, v) => ({ kind: 'string', stringValue: v });
const DEF_A = { kind: 'DefaultUser', userId: U.A, poolCriteria: null };
await rule('P9', ruleBody(L, 'QA REG AR P9 operators', ['Import'], [
  entry(and(G('P9 ew'), sm('last_name', 'EndsWith', 'Zeta')), [U.U]),
  entry(and(G('P9 ne'), { kind: 'Comparison', field: 'last_name', operator: 'NotEqual', value: S(0, 'Omega') }), [U.U]),
  entry(and(G('P9 in'), { kind: 'Membership', field: 'lead_source', negate: false, values: [S(0, 'web'), S(0, 'chat')] }), [U.U]),
  entry(and(G('P9 ni'), { kind: 'Membership', field: 'lead_source', negate: true, values: [S(0, 'web')] }), [U.U]),
  entry(and(G('P9 ct'), sm('last_name', 'Contains', 'mid')), [U.U]),
  entry(and(G('P9 eq'), eqS('last_name', 'Alpha')), [U.U]),
  entry(and(G('P9 nm'), { kind: 'Comparison', field: 'number_2', operator: 'GreaterThanOrEqual', value: { kind: 'double', doubleValue: 50 } }), [U.U]),
], DEF_A));
await rule('P10', ruleBody(D, 'QA REG AR P10 deals', ['Import', 'Api'], [entry(sw('deal_name', 'QA REG AR P10 '), [U.U])]));
await rule('P11', ruleBody(T, 'QA REG AR P11 tasks', ['Import', 'Api'], [entry(sw('subject', 'QA REG AR P11 '), [U.U])]));
await rule('P12', ruleBody(C, 'QA REG AR P12 custom', ['Import', 'Api'], [entry(sw('name', 'QA REG AR P12 '), [U.U])]));
await rule('P13', ruleBody(L, 'QA REG AR P13 suspended', ['Import'], [entry(G('P13 '), [U.T1, U.U])], DEF_A));
await rule('P14', ruleBody(L, 'QA REG AR P14 online', ['Import'], [entry(G('P14 '), [U.A, U.U], { availability: { requireOnline: true, requireOnShift: false } })], { kind: 'DefaultUser', userId: U.O, poolCriteria: null }));
const ON = ['UI01b', 'P9', 'P10', 'P11', 'P12', 'P13', 'P14', 'P6'];
for (const k of ON) o['on_' + k] = await setActive(AR[k], true);
await sleep(60000);
// AR-23 follow-up task (entry 1 of UI01b)
let li = leadImp(['QA REG AR UI01b fu imp']); await imp(L, li.hdr, li.keys, li.rows, 'ar-23', { rule: AR.UI01b });
// AR-15 operators: positive (-> U) and negative (-> A fallback)
const rows15 = [['P9 ew pos', 'Zeta', 'chat', ''], ['P9 ew neg', 'Beta', 'chat', ''], ['P9 ne pos', 'Gamma', 'chat', ''], ['P9 ne neg', 'Omega', 'chat', ''],
  ['P9 in pos', 'X', 'web', ''], ['P9 in neg', 'X', 'other', ''], ['P9 ni pos', 'X', 'chat', ''], ['P9 ni neg', 'X', 'web', ''],
  ['P9 ct pos', 'amidst', 'chat', ''], ['P9 ct neg', 'none', 'chat', ''], ['P9 eq pos', 'Alpha', 'chat', ''], ['P9 eq neg', 'Alphas', 'chat', ''], ['P9 nm pos', 'X', 'chat', '60'], ['P9 nm neg', 'X', 'chat', '10']];
const keys15 = ['first_name', 'phone', 'single_line_3_9', 'last_name', 'lead_source', 'number_2'];
const r15 = rows15.map(r => ['QA REG AR ' + r[0], phoneOf('QA REG AR ' + r[0]), 'QA REG', r[1], r[2], r[3]]);
o.imp15 = (await imp(L, keys15.map(k => 'H_' + k), keys15, r15, 'ar-15', { rule: AR.P9 })).sum;
// AR-21 suspended member (test user 1), always reactivated
let sus; try { sus = await api('PATCH', `/iam/users/${U.T1}`, { status: 'Suspended' }); o.suspend = E(sus); ledger('test user 1 suspended for AR-21 (reactivate after)');
  li = leadImp(['QA REG AR P13 s1', 'QA REG AR P13 s2']); await imp(L, li.hdr, li.keys, li.rows, 'ar-21', { rule: AR.P13 });
} finally { const re = await api('PATCH', `/iam/users/${U.T1}`, { status: 'Active' }); o.reactivate = E(re); ledger('test user 1 reactivated ' + re.s); }
// AR-22 online status
li = leadImp(['QA REG AR P14 o1', 'QA REG AR P14 o2']); await imp(L, li.hdr, li.keys, li.rows, 'ar-22', { rule: AR.P14 });
// AR-27 deals: API + import (QA REG layout RP)
const dApi = await apiCreate(D, 'QA REG AR P10 deal api');
const dk = ['deal_name', 'pipeline', 'stage', 'amount'];
o.imp27 = (await imp(D, dk.map(k => 'H_' + k), dk, [['QA REG AR P10 deal imp', DPIPE, 'qualification', '100']], 'ar-27', { rule: AR.P10, layout: ST.layouts.deals_RP })).sum;
// AR-28 tasks: API + import
const tApi = await apiCreate(T, 'QA REG AR P11 task api');
o.imp28 = (await imp(T, ['H_subject', 'H_status'], ['subject', 'status'], [['QA REG AR P11 task imp', 'Not Started']], 'ar-28', { rule: AR.P11 })).sum;
// AR-29 custom module: import + API
o.imp29 = (await imp(C, ['H_name'], ['name'], [['QA REG AR P12 custom imp']], 'ar-29', { rule: AR.P12 })).sum;
const cApi = await apiCreate(C, 'QA REG AR P12 custom api');
// AR-32 200 leads round robin P6 (U, A)
const n32 = Array.from({ length: 200 }, (_, i) => 'QA REG AR P6 bulk ' + String(i + 1).padStart(3, '0'));
li = leadImp(n32); o.imp32 = (await imp(L, li.hdr, li.keys, li.rows, 'ar-32', { rule: AR.P6 })).sum;
await sleep(15000);
// read back
const res = {};
res.fu_lead = own((await findByName(L, 'QA REG AR UI01b fu imp'))[0]);
const tasks = []; for (let p = 1; p <= 3; p++) { const it = arr((await api('GET', `/modules/${T}/records?page=${p}`)).j?.data); for (const x of it) { const f = flat(x.data); if (/QA REG AR follow-up/.test(f.subject || f.name || '')) tasks.push({ id: x.id, s: f.subject || f.name, owner: who(f.owner), related: short(f.related_to || f.what_id || f.lead || null, 80) }); } if (it.length < 100) break; }
res.fu_tasks = tasks;
res.ops = {}; for (const r of rows15) res.ops[r[0]] = own((await findByName(L, 'QA REG AR ' + r[0]))[0]);
res.sus = ['s1', 's2'].map(s => own(AR.ids['P13 ' + s] = (null), null)) && {};
for (const s of ['QA REG AR P13 s1', 'QA REG AR P13 s2', 'QA REG AR P14 o1', 'QA REG AR P14 o2']) { const f = (await findByName(L, s))[0]; res[s] = own(f); AR.ids[s] = f?.id; }
res.dealApi = own(await rec(D, dApi.id)) + ' s=' + dApi.s + (dApi.err ? ' ' + dApi.err.slice(0, 120) : ''); res.dealImp = own((await findByName(D, 'QA REG AR P10 deal imp'))[0]);
res.taskApi = own(await rec(T, tApi.id)) + ' s=' + tApi.s + (tApi.err ? ' ' + tApi.err.slice(0, 120) : ''); res.taskImp = own((await findByName(T, 'QA REG AR P11 task imp'))[0]);
res.customImp = own((await findByName(C, 'QA REG AR P12 custom imp'))[0]); res.customApi = own(await rec(C, cApi.id)) + ' s=' + cApi.s;
// bulk distribution
const cnt = {}; let found = 0; for (let p = 1; p <= 6; p++) { const it = arr((await api('GET', `/modules/${L}/records?page=${p}`)).j?.data); for (const x of it) { const f = flat(x.data); if (/^QA REG AR P6 bulk /.test(f.first_name || '')) { found++; const w = f.owner === undefined ? 'EMPTY' : who(f.owner); cnt[w] = (cnt[w] || 0) + 1; } } if (it.length < 100) break; }
res.bulk = { found, cnt };
for (const k of ON) o['off_' + k] = await setActive(AR[k], false);
AR.ids.dealApi = dApi.id; AR.ids.taskApi = tApi.id; AR.ids.customApi = cApi.id; saveAR();
// executions log recheck
const ex = arr((await api('GET', '/workflow/executions?sort_by=evaluated_at&sort_order=desc')).j?.data);
res.execNewest = ex.slice(0, 3).map(x => x.evaluatedAt + ' ' + (x.assignmentRuleId ? 'AR' : 'WF') + ' ' + x.outcome);
const fuLead = (await findByName(L, 'QA REG AR UI01b fu imp'))[0];
res.execForFuLead = fuLead ? (await exRows(fuLead.id)).length : 'n/a';
return { o, res };
