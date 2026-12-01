const B = JSON.parse(fs.readFileSync(RUN + '/out/baseline-crm.json', 'utf8'));
const M = Object.fromEntries(B.modules.map(m => [m.id, m.key]));
const o = {};
o.ar = B['assignment-rules'].items.filter(x => x.isActive && ['leads', 'deals', 'tasks'].includes(M[x.moduleId])).map(x => ({ n: x.name, m: M[x.moduleId], ch: x.allowedChannels, layout: x.layoutId, fb: short(x.fallback, 120) }));
o.ap = [];
for (const x of B['approval-processes'].items.filter(x => x.isActive && ['leads', 'deals', 'tasks'].includes(M[x.moduleId]))) {
  const d = (await api('GET', '/workflow/approval-processes/' + x.id)).j?.data || {};
  o.ap.push({ n: x.name, m: M[x.moduleId], on: x.executeOn, rules: short((d.rules || d.criteria || []).map ? (d.rules || []).map(r => r.criteria || r.condition) : d.criteria, 400), keys: Object.keys(d).slice(0, 30) });
}
const bp = B.blueprints['f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430'].find(x => (x.name || x.definition?.name) === 'AEX-01');
o.bpAEX = { keys: Object.keys(bp), def: short(bp.definition && Object.keys(bp.definition)), ec: short(bp.definition?.entryCriteria ?? bp.entryCriteria, 200), tf: bp.definition?.targetField };
return o;
