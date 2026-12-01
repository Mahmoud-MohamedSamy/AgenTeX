eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const r = await api('DELETE', `/modules/${LEADS}/blueprints/558cbedc-9716-4593-bc9a-ba1d36f301d6`);
const g = await api('GET', `/modules/${LEADS}/blueprints/558cbedc-9716-4593-bc9a-ba1d36f301d6`);
const r13 = await api('DELETE', `/modules/${LEADS}/blueprints/${SB.bps['QA REG BP 13 note attach'].id}`);
const g13 = await api('GET', `/modules/${LEADS}/blueprints/${SB.bps['QA REG BP 13 note attach'].id}`);
if (r.s < 300) ledger('blueprint QA REG BP 03 api 558cbedc deleted (BP-04 delete test)');
if (r13.s < 300) ledger('blueprint QA REG BP 13 note attach deleted (BP-04 delete with record test)');
const s = (await bps(LEADS, SB.l13, 'Mahmoud Samy')).d; const ed = await upd(LEADS, SB.l13, { lead_source: 'other' }, 'Mahmoud Samy');
return { del03: E(r).slice(0, 300), get03: g.s, del13: E(r13).slice(0, 300), get13: g13.s, lead13: { states: (s?.states || []).length, edit: ed.s, ls: (await rec(LEADS, SB.l13)).lead_source } };
