let p = (await api('GET', '/ai/policy')).j?.data; const before = JSON.stringify(p.descriptor.features.tia);
let fixed = null;
if (p.descriptor.features.tia.daily_credit_cap !== 2000000) { const d = JSON.parse(JSON.stringify(p.descriptor)); d.features.tia = { enabled: true, daily_credit_cap: 2000000, monthly_credit_cap: null };
  const r = await api('PUT', '/ai/policy', { expected_version: p.version, descriptor: d }); fixed = r.s; ledger('RT10: cap restore via API ' + r.s); }
p = (await api('GET', '/ai/policy')).j?.data; const ss = (await api('GET', '/agents/runtime-settings/tia-strong-steps')).j?.data;
console.log(JSON.stringify({ before, fixed, after: p.descriptor.features.tia, version: p.version, runtimeCap: ss.workspace_daily_credit_cap, used: ss.credits_used_today }));
