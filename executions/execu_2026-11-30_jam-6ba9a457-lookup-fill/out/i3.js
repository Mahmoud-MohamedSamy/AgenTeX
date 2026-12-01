const out = {}; const T = ST.TGT; const rows = [];
for (let i = 1; i <= 1000; i++) rows.push(['QA LF BULK ' + String(i).padStart(4, '0'), i % 2 ? 'QA LF Src One Renamed' : 'QA LF Src Two']);
const t0 = Date.now(); out.import = await imp(T, ['Name', 'Lookup A'], ['name', 'lk_a'], rows, 'qa-lf-bulk1000'); out.seconds = Math.round((Date.now() - t0) / 1000);
const all = []; let cur = ''; for (let i = 0; i < 20; i++) { const r = await api('GET', `/modules/${T}/records?limit=100${cur}`); all.push(...arr(r.j?.data).map(x => ({ id: x.id, v: flat(x.data) }))); const n = r.j?.meta?.next_cursor; if (!n) break; cur = '&cursor=' + encodeURIComponent(n); }
const bulk = all.filter(x => /^QA LF BULK/.test(x.v.name)); ST.BULK = bulk.map(x => x.id); saveState();
let ok = 0, bad = []; for (const x of bulk) { const n = +x.v.name.slice(-4); const exp = n % 2 ? ['QA LF Src One Renamed', 'Giza', 'C1'] : ['QA LF Src Two', 'Tanta', 'C2'];
  if (x.v.t_name === exp[0] && x.v.t_city === exp[1] && x.v.t_code === exp[2]) ok++; else bad.push(x.v.name + ':' + x.v.t_name + '/' + x.v.t_city); }
out.bulkFound = bulk.length; out.filledCorrect = ok; out.wrong = bad.slice(0, 8);
return out;
