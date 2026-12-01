eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const BP = SB.bps['QA REG BP 01 Leads screen'].id;
const g = (await api('GET', `/modules/${LEADS}/blueprints/${BP}`)).j?.data;
const d = await api('GET', `/modules/${LEADS}/blueprints/${BP}/draft`);
return { active: g.isActive, rev: g.revision, hasDraft: g.hasDraft, dv: g.draftVersion, liveT1: g.definition.transitions[0].name, draft: d.s + ' ' + short(d.j?.data?.definition?.transitions?.[0]?.name || d.j, 200) };
