const B = JSON.parse(fs.readFileSync(RUN + '/out/rt9-baseline.json', 'utf8')).runtime; const c = (await api('GET', '/agents/runtime-settings')).j?.data;
const body = { ...B }; delete body.version; body.tia_strong_steps_per_user_daily = Number(process.env.V || B.tia_strong_steps_per_user_daily); body.expected_version = c.version;
const r = await api('PUT', '/agents/runtime-settings', body); const n = (await api('GET', '/agents/runtime-settings')).j?.data;
const left = Object.keys(B).filter(k => !['version','updated_at','tia_strong_steps_per_user_daily'].includes(k) && JSON.stringify(B[k]) !== JSON.stringify(n[k]));
ledger(`RT9: strong steps per user -> ${body.tia_strong_steps_per_user_daily} (${r.s}) others changed=${left.length} — restore to ${B.tia_strong_steps_per_user_daily}`);
return { put: r.s, err: r.t.slice(0,400), now: n.tia_strong_steps_per_user_daily, ws: n.tia_strong_steps_per_workspace_daily, left, ss: (await api('GET', '/agents/runtime-settings/tia-strong-steps')).j?.data };
