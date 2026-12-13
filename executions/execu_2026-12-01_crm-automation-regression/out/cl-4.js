const LOG = RUN + '/out/cleanup-crm.log'; const lg = s => fs.appendFileSync(LOG, new Date().toISOString().slice(11, 19) + ' ' + s + '\n');
const inv = fs.readFileSync(RUN + '/out/cl-inv.jsonl', 'utf8').trim().split('\n').map(l => JSON.parse(l)); const modByKey = Object.fromEntries(inv.map(x => [x.key, x.moduleId]));
const sets = {}; for (const x of inv) if (x.items.length) sets[x.moduleId] = new Set(x.items.map(i => i.id));
// hidden / held records from the ledger
const led = fs.readFileSync(RUN + '/ledger.md', 'utf8').split('\n'); let extra = 0;
for (const line of led) { const m = line.match(/\b(lead|deal|task|record|OR lead)\b.*?([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i); if (!m || /SOAK/.test(line) || !/QA REG/.test(line)) continue;
  const id = m[2]; const mk = /deal/i.test(m[1]) ? 'deals' : /task/i.test(m[1]) ? 'tasks' : 'leads'; const mid = modByKey[mk];
  if (!sets[mid]) sets[mid] = new Set(); if (!sets[mid].has(id)) { const r = await api('GET', `/modules/${mid}/records/${id}`); if (r.s === 200 && Object.values(flat(r.j?.data?.data)).some(v => typeof v === 'string' && /^QA REG/.test(v) && !/SOAK/.test(v))) { sets[mid].add(id); extra++; } } }
lg('hidden/held records added from ledger: ' + extra);
const o = { extra, mods: {} }; const failed = [];
for (const [mid, set] of Object.entries(sets)) { const ids = [...set]; let del = 0;
  for (let i = 0; i < ids.length; i += 100) { const b = ids.slice(i, i + 100); const r = await api('POST', `/modules/${mid}/records/mass-delete`, { record_ids: b }); const d = r.j?.data || {};
    del += d.deleted || 0; for (const e of (d.errors || [])) failed.push({ mid, raw: e, id: e.record_id || e.recordId || e.id, err: JSON.stringify(e).slice(0, 200) }); if (r.s >= 300) lg('mass-delete error ' + E(r).slice(0, 200)); await sleep(500); }
  const key = inv.find(x => x.moduleId === mid)?.key; o.mods[key] = { candidates: ids.length, deleted: del }; lg(`deleted ${key}: ${del}/${ids.length}`); }
fs.writeFileSync(RUN + '/out/cl-failed.json', JSON.stringify(failed, null, 1)); o.failed = failed.length; o.failedSample = failed.slice(0, 5);
o.failedCodes = failed.reduce((a, f) => (a[f.err.split(' ')[0]] = (a[f.err.split(' ')[0]] || 0) + 1, a), {});
return o;
