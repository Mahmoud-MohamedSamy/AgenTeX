const o = {}; const C = JSON.parse(fs.readFileSync(RUN + '/out/cl-config.json', 'utf8'));
for (const l of C.qa.layouts.filter(l => /OR/.test(l.n) && ['leads', 'deals'].includes(l.key))) { const found = [];
  for (let p = 1; p <= 10; p++) { const it = arr((await api('GET', `/modules/${l.mod}/records?page=${p}&per_page=200`)).j?.data); if (!it.length) break; for (const x of it) if (x.created_with_layout_id === l.id || x.layout_id === l.id) found.push(x.id.slice(0, 8) + ' ' + (Object.values(flat(x.data)).find(v => typeof v === 'string' && v.length > 2) || '').slice(0, 40) + ' ' + x.created_at?.slice(0, 16)); if ((it[it.length - 1].created_at || '') < '2026-12-01') break; }
  o[l.n + ' @' + l.key] = found; }
return o;
