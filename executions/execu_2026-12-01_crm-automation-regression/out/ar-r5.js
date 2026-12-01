eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const o = {}; const own = r => r ? (r.owner === undefined ? 'EMPTY' : who(r.owner)) : 'NOT FOUND';
async function rule(key, b, active = true) { if (!AR[key]) { const r = await mkRule(b, active); o['mk' + key] = r.s + (r.err ? ' ' + r.err : ''); AR[key] = r.id; saveAR(); } return AR[key]; }
const G = n => sw('first_name', 'QA REG AR ' + n);
for (const k of ['UI01b','P5','P6','P7']) o['on_'+k] = await setActive(AR[k], true);
await sleep(60000);
// AR-08: save the rule again unchanged, then import at once and after 60 s
const x = await getRule(AR.UI01b); const rs = await api('PATCH', '/workflow/assignment-rules/' + AR.UI01b, x); o.resave = E(rs);
let li = leadImp(['QA REG AR UI01b resave2 imp1']); await imp(L, li.hdr, li.keys, li.rows, 'ar-08a', { rule: AR.UI01b });
await sleep(60000);
li = leadImp(['QA REG AR UI01b resave2 imp2']); await imp(L, li.hdr, li.keys, li.rows, 'ar-08b', { rule: AR.UI01b });
// AR-04b: import naming the deleted rule
li = leadImp(['QA REG AR UI01 deleted imp']); const dl = await imp(L, li.hdr, li.keys, li.rows, 'ar-04b', { rule: AR.UI01 }); o.deletedImport = dl.mapping || dl.up || dl.status;
// AR-09: manual create (no source) of a name that matches P2
const m = await apiCreate(L, 'QA REG AR P2 hit manual', {}, 'ndc-staging-owner', null);
// AR-14: swap P5 entries (guard-only entry first) then import a web lead
const p5 = await getRule(AR.P5); const sw5 = await api('PATCH', '/workflow/assignment-rules/' + AR.P5, { ...p5, entries: [p5.entries[1], p5.entries[0]] }); o.swapP5 = E(sw5);
await sleep(30000);
li = leadImp(['QA REG AR P5 W2'], { lead_source: 'web' }); await imp(L, li.hdr, li.keys, li.rows, 'ar-14', { rule: AR.P5 });
// AR-24: edit an assigned lead so it now matches the other entry
const x1 = AR.ids['QA REG AR P5 X1']; const ed = await api('PATCH', `/modules/${L}/records/${x1}`, { data: vals({ lead_source: 'web' }) }); o.edit = E(ed);
// AR-18: edit P6 (description) then import 2 more
const p6 = await getRule(AR.P6); o.editP6 = E(await api('PATCH', '/workflow/assignment-rules/' + AR.P6, { ...p6, description: 'edited ' + new Date().toISOString() }));
await sleep(30000);
li = leadImp(['QA REG AR P6 r5', 'QA REG AR P6 r6']); await imp(L, li.hdr, li.keys, li.rows, 'ar-18', { rule: AR.P6 });
// AR-25: import update existing (match on phone) for P2 hit imp with the rule P5 (would give U/A)
li = leadImp(['QA REG AR P2 hit imp']); li.rows[0][2] = 'QA REG upd';
const up = await imp(L, li.hdr, li.keys, li.rows, 'ar-25', { rule: AR.P7, mode: 'update', match: 'phone' }); o.updateImport = up.mapping || up.up || (up.status + ' ' + up.sum);
await sleep(8000);
for (const n of ['QA REG AR UI01b resave2 imp1', 'QA REG AR UI01b resave2 imp2', 'QA REG AR UI01 deleted imp', 'QA REG AR P5 W2', 'QA REG AR P6 r5', 'QA REG AR P6 r6']) { const f = await findByName(L, n); o[n] = own(f[0]); AR.ids[n] = f[0]?.id; }
o.manual = own(await rec(L, m.id)) + ' src=' + (await rec(L, m.id)).src; AR.ids['QA REG AR P2 hit manual'] = m.id;
const r24 = await rec(L, x1); o.edited_X1 = own(r24) + ' ls=' + r24.lead_source;
const r25 = await rec(L, AR.ids['QA REG AR P2 hit imp']); o.updated_P2hit = own(r25) + ' sl39=' + r25.single_line_3_9;
saveAR();
for (const k of ['UI01b','P5','P6','P7']) o['off_'+k] = await setActive(AR[k], false);
return o;
