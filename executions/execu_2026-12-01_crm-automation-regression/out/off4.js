const o = { bp: [], wf: [] };
const mods = arr((await api('GET', '/modules?limit=200')).j?.data);
for (const m of mods) { const r = await api('GET', `/modules/${m.id}/blueprints?includeInactive=true`); for (const x of arr(r.j?.data)) { const n = x.definition?.name || x.name || ''; if (!/^QA REG /.test(n) || !x.isActive) continue;
  const cur = (await api('GET', `/modules/${m.id}/blueprints/${x.id}`)).j?.data; const p = await api('PUT', `/modules/${m.id}/blueprints/${x.id}`, { isActive: false, definition: cur.definition, revision: cur.revision }); o.bp.push(n + ' ' + E(p)); } }
const B = JSON.parse(fs.readFileSync(RUN + '/out/state-BP.json', 'utf8')); const ids = new Set(); const w = v => { if (typeof v === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-/.test(v)) ids.add(v); else if (v && typeof v === 'object') Object.values(v).forEach(w); }; w(B);
for (const id of ids) { const r = await api('GET', '/workflow/rules/' + id); if (r.s === 200 && /^QA REG /.test(r.j.data.name) && (r.j.data.isActive ?? r.j.data.status === 'Active')) { const d = await api('POST', `/workflow/rules/${id}/deactivate`); o.wf.push(r.j.data.name + ' ' + d.s); } }
ledger('switched off QA REG BP leftovers: ' + o.bp.length + ' blueprints, ' + o.wf.length + ' WF rules');
return o;
