// set workspace cap 2000 units (1 credit), wait for runtime to apply, ask Tia (new chat), read status. Does NOT restore (cap-c.js does).
const o = { polls: [] }; let p = (await api('GET', '/ai/policy')).j?.data; const d = JSON.parse(JSON.stringify(p.descriptor)); d.features.tia = { ...d.features.tia, daily_credit_cap: 2000 };
const r = await api('PUT', '/ai/policy', { expected_version: p.version, descriptor: d }); o.set = r.s + ' v' + p.version + '→'; ledger('RT10: AI policy tia daily_credit_cap 2000 (' + r.s + ') — restore to 2000000'); o.tSet = new Date().toISOString();
for (let i = 0; i < 20; i++) { await sleep(15000); const ss = (await api('GET', '/agents/runtime-settings/tia-strong-steps')).j?.data; o.polls.push(`${new Date().toISOString().slice(11, 19)} cap=${ss?.workspace_daily_credit_cap} used=${ss?.credits_used_today}`); if (ss?.workspace_daily_credit_cap === 2000) break; }
o.statusBefore = (await api('GET', '/agents/tia/status?app=crm')).j?.data;
const x = await q9('cap-ws', 'hi'); o.ask = { text: x.text?.slice(0, 300), err: x.err, conv: x.conv }; if (x.conv) await api('DELETE', `/agents/tia/conversations/${x.conv}`);
const y = await q9('cap-ws', 'How many leads are there?'); o.ask2 = { text: y.text?.slice(0, 300), err: y.err }; if (y.conv) await api('DELETE', `/agents/tia/conversations/${y.conv}`);
o.statusAfter = (await api('GET', '/agents/tia/status?app=crm')).j?.data; o.desk = (await api('GET', '/agents/tia/status?app=desk')).j?.data;
console.log(JSON.stringify(o, null, 1));
