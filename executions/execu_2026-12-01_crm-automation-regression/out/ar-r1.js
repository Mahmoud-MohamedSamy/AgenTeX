eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const o = {};
if (!AR.P2) { const p2 = await mkRule(ruleBody(L, 'QA REG AR P2 fallback', ['Api', 'Import'], [entry(sw('first_name', 'QA REG AR P2 hit'), [U.U])], { kind: 'DefaultUser', userId: U.A, poolCriteria: null })); o.p2 = p2; AR.P2 = p2.id; saveAR(); }
const li = leadImp(['QA REG AR P1 imp r3', 'QA REG AR P2 hit imp', 'QA REG AR P2 miss imp']);
o.i1 = await imp(L, li.hdr, li.keys, [li.rows[0]], 'ar-r1-p1', { rule: AR.P1 });
o.i2 = await imp(L, li.hdr, li.keys, [li.rows[1], li.rows[2]], 'ar-r1-p2', { rule: AR.P2 });
const a = await apiCreate(L, 'QA REG AR P2 hit api', {}, 'Mahmoud Samy');
const ids = {};
for (const n of ['QA REG AR P1 imp r3', 'QA REG AR P2 hit imp', 'QA REG AR P2 miss imp']) ids[n] = (await findByName(L, n))[0]?.id;
ids['QA REG AR P2 hit api (U creates)'] = a.id;
const t0 = Date.now(); const seen = {};
for (let i = 0; i < 8; i++) { for (const [n, id] of Object.entries(ids)) { const r = await rec(L, id); seen[n] = (seen[n] || []); const v = r.owner === undefined ? 'EMPTY' : who(r.owner); if (seen[n].slice(-1)[0] !== v) seen[n].push(v); } await sleep(10000); }
o.ownersOver80s = seen;
o.ex = {}; for (const [n, id] of Object.entries(ids)) o.ex[n] = (await exRows(id)).length;
o.ids = ids;
return o;
