eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const base = { name: 'QA REG BP 03 api', description: '', moduleKey: 'leads', layoutId: L_STD, targetField: 'lead_source', continuous: false, entryCriteria: { op: 'startsWith', field: 'first_name', value: 'QA REG BP 03' } };
const a = await api('POST', `/modules/${LEADS}/blueprints`, { isActive: true, definition: { ...base, states: [], transitions: [] } });
const b = await api('POST', `/modules/${LEADS}/blueprints`, { isActive: true, definition: { ...base, states: [st('chat', 0), st('web', 1, true)], transitions: [tr('t0', '', 'chat', 'web')] } });
const out = { noStates: E(a), unnamed: E(b) };
for (const r of [a, b]) if (r.j?.data?.id) { ledger('blueprint QA REG BP 03 api ' + r.j.data.id + ' (accepted by API)'); SB.bps['QA REG BP 03 api ' + r.j.data.id.slice(0, 4)] = { id: r.j.data.id, M: LEADS }; await bpActive(LEADS, r.j.data.id, false); }
saveSB();
const pass = a.s >= 400 && b.s >= 400;
result('BP-03', pass ? 'PASS' : 'FAIL', `Screen: no states → "At least one state is required", Publish disabled; unnamed transition → "needs a name", Publish disabled, forced click sends nothing. API: no states → ${out.noStates.slice(0, 120)}; unnamed transition → ${out.unnamed.slice(0, 120)}`, { evidence: 'evidence/ui/BP/bp-03-unnamed.png' });
return out;
