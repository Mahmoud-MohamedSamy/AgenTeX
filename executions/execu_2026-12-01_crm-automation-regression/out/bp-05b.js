eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const id = SB.bps['QA REG BP 05 Leads runtime'].id;
const on = await bpActive(LEADS, id, true);
const g = (await api('GET', `/modules/${LEADS}/blueprints/${id}`)).j?.data;
return { on, active: g.isActive, rev: g.revision, ownerIssues: g.ownerIssues };
