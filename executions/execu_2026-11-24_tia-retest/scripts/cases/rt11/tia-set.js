// set features.tia.enabled = process.env.ON==='1'; wait until status matches
const want = process.env.ON === '1'; const p = (await api('GET', '/ai/policy')).j?.data; const d = JSON.parse(JSON.stringify(p.descriptor)); d.features.tia = { ...d.features.tia, enabled: want };
const r = await api('PUT', '/ai/policy', { expected_version: p.version, descriptor: d }); ledger(`RT11: AI policy tia.enabled ${want} (${r.s}, from v${p.version}) — ${want ? 'turn OFF after tests' : 'restored to off'}`);
const polls = []; for (let i = 0; i < 16; i++) { await sleep(15000); const s = (await api('GET', '/agents/tia/status?app=crm')).j?.data; polls.push(new Date().toISOString().slice(11, 19) + ' ' + s?.available + ' ' + s?.reason); if (!!s?.available === want) break; }
const q = (await api('GET', '/ai/policy')).j?.data; console.log(JSON.stringify({ put: r.s, from: p.version, to: q.version, tia: q.descriptor.features.tia, polls }, null, 1));
