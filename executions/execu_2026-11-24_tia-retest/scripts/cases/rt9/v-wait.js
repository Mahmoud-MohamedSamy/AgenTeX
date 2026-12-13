const t0 = Date.now(); const seen = [];
while (Date.now() - t0 < 240000) { const r = await api('GET', '/agents/tia/status'); seen.push(r.s); if (r.s === 200) break; await sleep(15000); }
return { seen, secs: Math.round((Date.now() - t0) / 1000) };
