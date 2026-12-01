const all = []; for (let p = 1; p <= 12; p++) { const r = await api('GET', `/modules/${ST.TGT}/records?limit=100&page=${p}`); const d = arr(r.j?.data); all.push(...d.map(x => ({ id: x.id, v: flat(x.data) }))); if (!r.j?.meta?.more_records) break; }
const bulk = all.filter(x => /^QA LF BULK/.test(x.v.name)); let ok = 0; const bad = [];
for (const x of bulk) { const n = +x.v.name.slice(-4); const e = n % 2 ? ['QA LF Src One Renamed', 'Giza', 'C1'] : ['QA LF Src Two', 'Tanta', 'C2']; if (x.v.t_name === e[0] && x.v.t_city === e[1] && x.v.t_code === e[2]) ok++; else bad.push(x.v.name); }
ST.BULK = bulk.map(x => x.id); saveState(); return { listed: all.length, bulk: bulk.length, unique: new Set(bulk.map(x => x.v.name)).size, ok, bad: bad.length, sample: bad.slice(0, 5) };
