eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const li = leadImp(['QA REG AR UI01b on imp', 'QA REG AR UI01 deleted imp']);
const i1 = await imp(L, li.hdr, li.keys, [li.rows[0]], 'ar-r4-on', { rule: AR.UI01b });
const i2 = await imp(L, li.hdr, li.keys, [li.rows[1]], 'ar-r4-deleted', { rule: 'fa9ebb02-d0bd-4ff3-a036-59c5c56c01b0' });
await sleep(8000);
const f1 = await findByName(L, 'QA REG AR UI01b on imp'), f2 = await findByName(L, 'QA REG AR UI01 deleted imp');
const g = await api('GET', '/workflow/assignment-rules/fa9ebb02-d0bd-4ff3-a036-59c5c56c01b0');
return { on: i1.status + ' owner=' + f1.map(r => r.owner === undefined ? 'EMPTY' : who(r.owner)), deleted: (i2.mapping || i2.status) + ' owner=' + f2.map(r => r.owner === undefined ? 'EMPTY' : who(r.owner)), getDeleted: g.s };
