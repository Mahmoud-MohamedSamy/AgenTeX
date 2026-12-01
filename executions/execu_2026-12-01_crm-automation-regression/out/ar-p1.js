eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
// Probe: which rule applies on API create and on import when several rules are active. Rule P1 guarded "QA REG AR P1" -> U.
const p = await mkRule(ruleBody(L, 'QA REG AR P1 probe', ['Api', 'Import'], [entry(sw('first_name', 'QA REG AR P1 '), [U.U])]));
AR.P1 = p.id; saveAR();
const a = await apiCreate(L, 'QA REG AR P1 api');
const b = await apiCreate(L, 'QA REG AR P1x nomatch api');
await sleep(8000);
const ra = await rec(L, a.id), rb = await rec(L, b.id);
const li = leadImp(['QA REG AR P1 imp norule', 'QA REG AR P1 imp rule']);
const i1 = await imp(L, li.hdr, li.keys, [li.rows[0]], 'ar-p1-norule');
const i2 = await imp(L, li.hdr, li.keys, [li.rows[1]], 'ar-p1-rule', { rule: p.id });
await sleep(4000);
const f1 = await findByName(L, 'QA REG AR P1 imp norule'), f2 = await findByName(L, 'QA REG AR P1 imp rule');
return {
  rule: p, apiMatch: { s: a.s, err: a.err, src: ra.src, owner: who(ra.owner), ex: await exRows(a.id) }, apiNoMatch: { s: b.s, src: rb.src, owner: who(rb.owner), ex: await exRows(b.id) },
  impNoRule: { i1, rec: f1.map(x => ({ id: x.id, owner: who(x.owner) })), ex: f1[0] && await exRows(f1[0].id) },
  impRule: { i2, rec: f2.map(x => ({ id: x.id, owner: who(x.owner) })), ex: f2[0] && await exRows(f2[0].id) }
};
