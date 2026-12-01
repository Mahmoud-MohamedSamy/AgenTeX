eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const BP = SB.bps['QA REG BP 01 Leads screen'].id;
const s = await bps(LEADS, SB.lead02b);
const v = await api('GET', `/modules/${LEADS}/blueprints/${BP}/versions`);
const r = await mk(LEADS, 'QA REG BP 01 lead v1c', { first_name: 'QA REG BP 01 lead v1c', last_name: 'One', single_line_3_9: 'x', lead_source: 'chat' }, L_STD);
await sleep(4000); const s2 = await bps(LEADS, r.id); SB.lead02c = r.id; saveSB();
return { existingLeadSees: s.d?.states?.[0]?.allTransitions?.map(t => t.name), newLeadSees: s2.d?.states?.[0]?.allTransitions?.map(t => t.name), versions: short(v.j?.data, 700) };
