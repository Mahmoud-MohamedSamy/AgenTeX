eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const all = arr((await api('GET', `/modules/${LEADS}/blueprints?includeInactive=true`)).j?.data);
const l = all.filter(x => /QA REG BP/.test(JSON.stringify(x).slice(0, 3000)));
const o = { names: all.map(x => (x.definition?.name || x.name) + ':' + x.isActive), keys: Object.keys(all[0] || {}) };
for (const x of l) { const d = (await api('GET', `/modules/${LEADS}/blueprints/${x.id}`)).j?.data; const def = d.definition?.states?.length ? d.definition : (d.draft?.definition || d.draftDefinition || d.definition);
  o[x.id] = { active: d.isActive, hasDraft: d.hasDraft, draftVersion: d.draftVersion, rev: d.revision, defName: d.definition?.name, defStates: (d.definition?.states || []).length, keys: Object.keys(d), ec: short(def?.entryCriteria, 200) };
  SB.bps = SB.bps || {}; SB.bps['QA REG BP 01 Leads screen'] = { id: x.id, M: LEADS }; }
const dr = l[0] && await api('GET', `/modules/${LEADS}/blueprints/${l[0].id}/draft`); if (dr) o.draft = dr.s + ' ' + short(dr.j?.data, 900);
saveSB(); return o;
