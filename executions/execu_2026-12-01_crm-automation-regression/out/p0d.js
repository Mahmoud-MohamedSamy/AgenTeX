const B = JSON.parse(fs.readFileSync(RUN + '/out/baseline-crm.json', 'utf8'));
const M = Object.fromEntries(B.modules.map(m => [m.id, m.key]));
const want = new Set(['leads', 'deals', 'tasks']);
const mk = x => M[x.moduleId || x.module_id] || x.moduleKey || x.definition?.moduleKey || x.moduleId;
const act = x => [true, 'active', 'Active'].includes(x.isActive ?? x.is_active ?? x.active ?? x.status);
const out = [];
for (const ep of ['assignment-rules', 'approval-processes', 'rules', 'review-processes']) for (const x of B[ep].items) if (act(x) && want.has(mk(x))) {
  const crit = x.criteria || x.entryCriteria || x.entries?.map(e => e.criteria) || x.trigger;
  out.push({ ep, name: x.name, mod: mk(x), trig: short(x.trigger || x.executeOn || x.channels || x.sources, 150), crit: short(x.criteria || x.entryCriteria || (x.entries || []).map(e => e.criteria || e.conditions), 400) });
}
for (const [mid, list] of Object.entries(B.blueprints)) for (const x of list) if (want.has(M[mid])) out.push({ ep: 'blueprint', name: x.name || x.definition?.name, mod: M[mid], active: x.isActive, crit: short(x.definition?.entryCriteria || x.entryCriteria, 300) });
return out;
