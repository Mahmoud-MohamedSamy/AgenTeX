const p = (await api('GET', '/ai/policy')).j?.data; const ss = (await api('GET', '/agents/runtime-settings/tia-strong-steps')).j?.data;
const st = (await api('GET', '/agents/tia/status?app=crm')).j?.data; const w = (await api('GET', '/ai/credits/wallet')).j?.data;
console.log(JSON.stringify({ policyVersion: p?.version, tia: p?.descriptor?.features?.tia, strong: ss, status: st, walletKeys: w && Object.keys(w), wallet: w && JSON.stringify(w).slice(0, 300) }, null, 1));
