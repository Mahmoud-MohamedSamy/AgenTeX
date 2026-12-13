const LOG = RUN + '/out/cleanup-crm.log'; const lg = s => fs.appendFileSync(LOG, new Date().toISOString().slice(11, 19) + ' ' + s + '\n');
const mods = arr((await api('GET', '/modules?limit=200')).j?.data).map(m => ({ id: m.id, key: m.key || m.apiName || m.moduleKey, name: m.labels?.en || m.name }));
const isQA = d => { const f = flat(d); const vals = Object.values(f).filter(v => typeof v === 'string'); const q = vals.some(v => /^QA REG/.test(v)); const soak = vals.some(v => /^QA REG WF SOAK/.test(v)); return q && !soak ? 'qa' : soak ? 'soak' : null; };
const inv = {}; const soak = [];
for (const m of mods) { let page = 1, items = []; while (page <= 60) { const r = await api('GET', `/modules/${m.id}/records?page=${page}&per_page=100`); const it = arr(r.j?.data); if (r.s >= 300 || !it.length) break;
    for (const x of it) { const c = isQA(x.data); if (c === 'qa') items.push({ id: x.id, n: (Object.values(flat(x.data)).find(v => typeof v === 'string' && /^QA REG/.test(v)) || '').slice(0, 60), at: x.created_at }); if (c === 'soak') soak.push(x.id); }
    const last = it[it.length - 1]; if ((last.created_at || '') < '2026-12-01') break; page++; await sleep(150); }
  if (items.length) inv[m.key || m.id] = { moduleId: m.id, n: items.length, items }; }
// add ids from state files (held records are hidden from lists)
const ids = new Set(); for (const f of fs.readdirSync(RUN + '/out').filter(f => /^state.*\.json$/.test(f))) { const t = fs.readFileSync(RUN + '/out/' + f, 'utf8'); for (const m of t.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g) || []) ids.add(m); }
for (const m of (fs.readFileSync(RUN + '/ledger.md', 'utf8').match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g) || [])) ids.add(m);
fs.writeFileSync(RUN + '/out/cl-inventory.json', JSON.stringify({ inv, soak, candidateIds: [...ids] }, null, 1));
lg('inventory: ' + Object.entries(inv).map(([k, v]) => k + '=' + v.n).join(' ') + ' soak=' + soak.length + ' candidateIds=' + ids.size);
return { counts: Object.fromEntries(Object.entries(inv).map(([k, v]) => [k, v.n])), soak: soak.length, candidateIds: ids.size };
