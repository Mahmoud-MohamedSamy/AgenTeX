eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const r = await api('GET', `/timeline/records/leads/${OS.recs['OR-16']}/feed`); const it = arr(r.j?.data);
return { s: r.s, keys: Object.keys(it[0] || {}), items: it.map(x => short(x, 260)).slice(0, 10) };
