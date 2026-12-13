const LOG = RUN + '/out/cleanup-crm.log'; const lg = s => fs.appendFileSync(LOG, new Date().toISOString().slice(11, 19) + ' ' + s + '\n');
const OUT = RUN + '/out/cl-inv.jsonl'; const done = new Set(fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l).moduleId) : []);
const mods = arr((await api('GET', '/modules?limit=200')).j?.data);
const strs = d => Object.values(flat(d)).filter(v => typeof v === 'string');
for (const m of mods) { if (done.has(m.id)) continue; const key = m.key || m.moduleKey || m.apiName; let page = 1; const items = [], soak = []; const t0 = Date.now();
  while (page <= 80) { const r = await api('GET', `/modules/${m.id}/records?page=${page}&per_page=200`); const it = arr(r.j?.data); if (r.s >= 300 || !it.length) break;
    for (const x of it) { const s = strs(x.data); if (s.some(v => /^QA REG WF SOAK/.test(v))) soak.push(x.id); else if (s.some(v => /^QA REG/.test(v))) items.push({ id: x.id, n: (s.find(v => /^QA REG/.test(v)) || '').slice(0, 50) }); }
    if ((it[it.length - 1].created_at || '') < '2026-12-01') break; page++; }
  fs.appendFileSync(OUT, JSON.stringify({ moduleId: m.id, key, pages: page, items, soak }) + '\n'); lg(`inv ${key}: ${items.length} QA REG, ${soak.length} soak, ${page} pages, ${((Date.now() - t0) / 1000).toFixed(0)} s`); }
const all = fs.readFileSync(OUT, 'utf8').trim().split('\n').map(l => JSON.parse(l));
return all.filter(x => x.items.length || x.soak.length).map(x => `${x.key}: ${x.items.length} qa, ${x.soak.length} soak`);
