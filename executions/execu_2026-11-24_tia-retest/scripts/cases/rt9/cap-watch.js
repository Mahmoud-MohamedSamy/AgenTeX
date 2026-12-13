const out = []; for (let i = 0; i < 6; i++) { const ss = (await api('GET', '/agents/runtime-settings/tia-strong-steps')).j?.data; const st = (await api('GET', '/agents/tia/status?app=crm')).j?.data; const pv = (await api('GET', '/ai/policy')).j?.data;
  out.push(`${new Date().toISOString().slice(11, 19)} runtimeCap=${ss?.workspace_daily_credit_cap} used=${ss?.credits_used_today} policyCap=${pv?.descriptor?.features?.tia?.daily_credit_cap} v${pv?.version} status=${JSON.stringify(st)}`); if (i < 5) await sleep(30000); }
console.log(out.join('\n'));
