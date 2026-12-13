let n = 0, total = 0;
for (let p = 1; p <= 40; p++) { const it = arr((await api('GET', `/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records?page=${p}&per_page=100`)).j?.data); total += it.length; for (const x of it) { const f = flat(x.data); if (/QA REG/.test(f.first_name || '')) n++; } if (it.length < 100) break; }
return { leadsScanned: total, qaRegLeft: n };
