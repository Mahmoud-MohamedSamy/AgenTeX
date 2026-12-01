eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const o = {};
const eqS = (f, v) => ({ kind: 'Comparison', field: f, operator: 'Equal', negate: null, caseInsensitive: null, stringValue: null, value: { kind: 'string', stringValue: v }, values: null, operands: null });
async function rule(key, b, active = true) { if (!AR[key]) { const r = await mkRule(b, active); o['mk' + key] = r.s + (r.err ? ' ' + r.err : ''); AR[key] = r.id; saveAR(); } return AR[key]; }
const G = n => sw('first_name', 'QA REG AR ' + n);
await rule('P3', ruleBody(L, 'QA REG AR P3 import only', ['Import'], [entry(G('P3 '), [U.U])]));
await rule('P4', ruleBody(L, 'QA REG AR P4 api only', ['Api'], [entry(G('P4 '), [U.U])]));
await rule('P5', ruleBody(L, 'QA REG AR P5 two entries', ['Import', 'Api'], [entry(and(G('P5 '), eqS('lead_source', 'web')), [U.A]), entry(G('P5 '), [U.U])]));
await rule('P6', ruleBody(L, 'QA REG AR P6 round robin', ['Import', 'Api'], [entry(G('P6 '), [U.U, U.A])]));
await rule('P7', ruleBody(L, 'QA REG AR P7 leave unassigned', ['Import', 'Api'], [entry(G('P7 hit'), [U.U])]));
await rule('P8', ruleBody(L, 'QA REG AR P8 inactive', ['Import', 'Api'], [entry(G('P8 '), [U.U])]), false);
// API-channel creates by the owner (expect U from P2 / O for P3)
const apis = { 'QA REG AR P2 hit api O': null, 'QA REG AR P3 api O': null, 'QA REG AR P4 api O': null };
for (const n of Object.keys(apis)) apis[n] = (await apiCreate(L, n)).id;
// imports
const run = async (tag, ruleId, rows) => { const li = leadImp(rows.map(r => r[0]), { lead_source: '' }); li.rows.forEach((x, i) => x[3] = rows[i][1] || ''); return imp(L, li.hdr, li.keys, li.rows, tag, { rule: ruleId }); };
o.i_P4 = (await run('ar-r2-p4', AR.P4, [['QA REG AR P4 imp']])).status;
o.i_P5 = (await run('ar-r2-p5', AR.P5, [['QA REG AR P5 W1', 'web'], ['QA REG AR P5 X1', 'chat']])).status;
o.i_P6 = (await run('ar-r2-p6', AR.P6, [['QA REG AR P6 r1'], ['QA REG AR P6 r2'], ['QA REG AR P6 r3'], ['QA REG AR P6 r4']])).status;
o.i_P7 = (await run('ar-r2-p7', AR.P7, [['QA REG AR P7 miss']])).status;
o.i_P8 = await run('ar-r2-p8', AR.P8, [['QA REG AR P8 imp']]);
await sleep(15000);
const names = ['QA REG AR P4 imp', 'QA REG AR P5 W1', 'QA REG AR P5 X1', 'QA REG AR P6 r1', 'QA REG AR P6 r2', 'QA REG AR P6 r3', 'QA REG AR P6 r4', 'QA REG AR P7 miss', 'QA REG AR P8 imp'];
o.owners = {};
for (const [n, id] of Object.entries(apis)) { const r = await rec(L, id); o.owners[n] = (r.owner === undefined ? 'EMPTY' : who(r.owner)) + ' src=' + r.src; AR.ids = AR.ids || {}; AR.ids[n] = id; }
for (const n of names) { const f = await findByName(L, n); AR.ids = AR.ids || {}; AR.ids[n] = f[0]?.id; o.owners[n] = f.length ? (f[0].owner === undefined ? 'EMPTY' : who(f[0].owner)) : 'NOT FOUND'; }
saveAR();
return o;
