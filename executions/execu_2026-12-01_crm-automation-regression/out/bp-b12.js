eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const id = SB.bps['QA REG BP 13 note attach'].id;
const g = await api('GET', `/modules/${LEADS}/blueprints/${id}`);
const s = (await bps(LEADS, SB.l13, 'Mahmoud Samy')).d;
const ed = await upd(LEADS, SB.l13, { lead_source: 'other' }, 'Mahmoud Samy');
return { bp: g.s + ' active=' + g.j?.data?.isActive, leadState: short(s?.states?.map(x => x.blueprintName + ':' + x.activeStates), 200), offered: (s?.transitions || []).map(t => t.transitionName), editLocked: ed, ls: (await rec(LEADS, SB.l13)).lead_source };
